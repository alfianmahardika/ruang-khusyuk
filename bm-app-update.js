/*! Best Muslim — in-app update modal for native Android (app.bestmuslim).
 *  Forced or optional Play Store prompt, remote policy, fail-open.
 *  Never runs on web (bestmuslim.app) or iOS. */
(function (root) {
  "use strict";

  var CFG = root.BM_APP_UPDATE_CONFIG || {};
  var APP_ID = CFG.appId || "app.bestmuslim";
  var MARKET = CFG.playStoreMarket || ("market://details?id=" + APP_ID);
  var HTTPS = CFG.playStoreHttps || ("https://play.google.com/store/apps/details?id=" + APP_ID);
  var TIMEOUT = CFG.fetchTimeoutMs || 4500;
  var SOFT_HOURS = CFG.softRemindHours || 24;
  var SOFT_KEY = "rk_bm_upd_soft";
  var checking = false;
  var visible = false;
  var forcedOpen = false;
  var lastDecision = null;

  var FALLBACK = {
    id: {
      title: "Versi baru sudah siap ⚡",
      force: "Kami menambahkan perbaikan penting di Best Muslim. Silakan perbarui ke versi terbaru untuk melanjutkan.",
      soft: "Kami menambahkan perbaikan penting di Best Muslim. Perbarui sekarang agar ibadah harian tetap lancar.",
      later: "Nanti saja",
      play: "Dapatkan di Google Play"
    },
    en: {
      title: "A new version is ready ⚡",
      force: "We've added important improvements to Best Muslim. Please update to the latest version to continue.",
      soft: "We've added important improvements to Best Muslim. Update now so daily worship stays smooth.",
      later: "Later",
      play: "Get it on Google Play"
    },
    ar: {
      title: "يتوفر إصدار جديد ⚡",
      force: "أضفنا تحسينات مهمة في Best Muslim. يرجى التحديث إلى أحدث إصدار للمتابعة.",
      soft: "أضفنا تحسينات مهمة في Best Muslim. حدّث الآن ليبقى وردك اليومي سلسًا.",
      later: "لاحقًا",
      play: "احصل عليه من Google Play"
    }
  };

  function lang() {
    try {
      if (root.BMI18N && typeof BMI18N.getLang === "function") return BMI18N.getLang() || "id";
    } catch (e) {}
    try {
      var v = JSON.parse(localStorage.getItem("rk_lang") || '"id"');
      return v || "id";
    } catch (e2) {
      return "id";
    }
  }

  function t(key, fallback) {
    try {
      if (root.BMI18N && typeof BMI18N.t === "function") {
        var got = BMI18N.t(key, null);
        if (got && got !== key) return got;
      }
    } catch (e) {}
    var pack = FALLBACK[lang()] || FALLBACK.id;
    if (key === "update.title") return pack.title;
    if (key === "update.body.force") return pack.force;
    if (key === "update.body.soft") return pack.soft;
    if (key === "update.later") return pack.later;
    if (key === "update.play") return pack.play;
    return fallback != null ? fallback : pack.title;
  }

  function ua() {
    return String((root.navigator && navigator.userAgent) || "");
  }

  function capPlatform() {
    try {
      var C = root.Capacitor;
      if (!C) return "";
      if (typeof C.getPlatform === "function") return String(C.getPlatform() || "");
      if (C.platform) return String(C.platform);
    } catch (e) {}
    return "";
  }

  function isNative() {
    try {
      var C = root.Capacitor;
      if (C && typeof C.isNativePlatform === "function") return !!C.isNativePlatform();
    } catch (e) {}
    return false;
  }

  function isIOS() {
    var p = capPlatform() || String((root.BM_NATIVE_APP && BM_NATIVE_APP.platform) || "");
    if (p === "ios") return true;
    if (p === "android") return false;
    return /iPhone|iPad|iPod/i.test(ua());
  }

  function isAndroidNative() {
    if (isIOS()) return false;
    var injected = String((root.BM_NATIVE_APP && BM_NATIVE_APP.platform) || "");
    var p = capPlatform() || injected;
    if (p === "android" && (isNative() || injected === "android" || root.BM_STORE_BUILD)) return true;
    if (isNative() && /Android/i.test(ua())) return true;
    if (root.BM_STORE_BUILD && /Android/i.test(ua()) && !/iPhone|iPad|iPod/i.test(ua())) return true;
    return false;
  }

  function previewMode() {
    try {
      var host = String((root.location && location.hostname) || "");
      var local = host === "localhost" || host === "127.0.0.1" || host === "";
      if (!local) return "";
      var q = new URLSearchParams(location.search || "");
      var v = String(q.get("bmUpdatePreview") || "").toLowerCase();
      if (v === "forced" || v === "force" || v === "optional" || v === "soft") {
        return v === "force" ? "forced" : v === "soft" ? "optional" : v;
      }
    } catch (e) {}
    return "";
  }

  function parseCode(v) {
    var n = parseInt(v, 10);
    return isFinite(n) && n > 0 ? n : 0;
  }

  function cmpVersion(a, b) {
    var pa = String(a || "0").split(/[^\d]+/).filter(Boolean).map(function (x) { return parseInt(x, 10) || 0; });
    var pb = String(b || "0").split(/[^\d]+/).filter(Boolean).map(function (x) { return parseInt(x, 10) || 0; });
    var len = Math.max(pa.length, pb.length, 1);
    for (var i = 0; i < len; i++) {
      var da = pa[i] || 0;
      var db = pb[i] || 0;
      if (da < db) return -1;
      if (da > db) return 1;
    }
    return 0;
  }

  function normalizeConfig(raw) {
    if (!raw || typeof raw !== "object") return null;
    var row = raw;
    if (Array.isArray(raw)) row = raw[0];
    if (row && row.android && typeof row.android === "object" && !row.platform) row = row.android;
    if (!row || typeof row !== "object") return null;
    var platform = String(row.platform || "android").toLowerCase();
    return {
      platform: platform,
      min_required_version: String(row.min_required_version || ""),
      min_required_version_code: parseCode(row.min_required_version_code),
      latest_version: String(row.latest_version || ""),
      latest_version_code: parseCode(row.latest_version_code),
      force_update: !!row.force_update,
      title: String(row.title || "").trim(),
      message: String(row.message || "").trim(),
      store_url: String(row.store_url || "").trim(),
      is_active: row.is_active === true || row.is_active === "true" || row.is_active === 1
    };
  }

  function decide(current, remote) {
    var cfg = normalizeConfig(remote);
    if (!cfg || !cfg.is_active) return { show: false, mode: "none", reason: "inactive" };
    if (cfg.platform && cfg.platform !== "android") return { show: false, mode: "none", reason: "platform" };
    if (!current) return { show: false, mode: "none", reason: "unknown-version" };

    var curCode = parseCode(current.versionCode);
    var latestCode = cfg.latest_version_code;
    var minCode = cfg.min_required_version_code;
    var behindLatest = false;
    var belowMin = false;

    if (curCode && latestCode) behindLatest = curCode < latestCode;
    else if (current.versionName && cfg.latest_version) behindLatest = cmpVersion(current.versionName, cfg.latest_version) < 0;
    else return { show: false, mode: "none", reason: "uncomparable" };

    if (curCode && minCode) belowMin = curCode < minCode;
    else if (current.versionName && cfg.min_required_version) belowMin = cmpVersion(current.versionName, cfg.min_required_version) < 0;

    if (!behindLatest && !belowMin) return { show: false, mode: "none", reason: "up-to-date" };

    var mode = (cfg.force_update || belowMin) ? "forced" : "optional";
    return { show: true, mode: mode, reason: mode, config: cfg, current: current };
  }

  function readSoftStamp() {
    try {
      return JSON.parse(localStorage.getItem(SOFT_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function softAllowed(decision) {
    if (!decision || decision.mode !== "optional") return true;
    var stamp = readSoftStamp();
    if (!stamp) return true;
    var code = decision.config && decision.config.latest_version_code;
    if (stamp.code && code && stamp.code !== code) return true;
    var age = Date.now() - (stamp.ts || 0);
    return age >= SOFT_HOURS * 3600 * 1000;
  }

  function markSoft(decision) {
    try {
      localStorage.setItem(SOFT_KEY, JSON.stringify({
        code: decision && decision.config ? decision.config.latest_version_code : 0,
        ts: Date.now()
      }));
    } catch (e) {}
  }

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var tmr = setTimeout(function () {
        if (done) return;
        done = true;
        reject(new Error("timeout"));
      }, ms);
      promise.then(function (v) {
        if (done) return;
        done = true;
        clearTimeout(tmr);
        resolve(v);
      }, function (err) {
        if (done) return;
        done = true;
        clearTimeout(tmr);
        reject(err);
      });
    });
  }

  function fetchJson(url) {
    return withTimeout(fetch(url, { cache: "no-store", credentials: "omit" }), TIMEOUT).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    });
  }

  function fetchSupabase() {
    var url = CFG.supabaseUrl;
    var key = CFG.supabaseAnonKey;
    var table = CFG.supabaseTable || "app_update_config";
    if (!url || !key) return Promise.reject(new Error("no-supabase"));
    var endpoint = url.replace(/\/$/, "") + "/rest/v1/" + table +
      "?platform=eq.android&is_active=eq.true&select=platform,min_required_version,min_required_version_code,latest_version,latest_version_code,force_update,title,message,store_url,is_active";
    return withTimeout(fetch(endpoint, {
      cache: "no-store",
      credentials: "omit",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        Accept: "application/json"
      }
    }), TIMEOUT).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (rows) {
      if (!rows || !rows.length) throw new Error("empty");
      return rows[0];
    });
  }

  function fetchRemoteConfig() {
    return fetchSupabase().catch(function () {
      var urls = (CFG.remoteJsonUrls || []).slice();
      try {
        if (root.location && location.origin && location.origin !== "null") {
          urls.push(location.origin.replace(/\/$/, "") + "/app-update.json");
        }
      } catch (e) {}
      urls.push("app-update.json");
      var i = 0;
      function next() {
        if (i >= urls.length) return Promise.reject(new Error("no-remote"));
        var u = urls[i++];
        return fetchJson(u).then(function (j) {
          var n = normalizeConfig(j);
          if (!n) throw new Error("bad-json");
          return n;
        }).catch(next);
      }
      return next();
    }).then(normalizeConfig);
  }

  function currentVersion() {
    var injected = root.BM_NATIVE_APP || {};
    var fromInjected = {
      versionName: String(injected.versionName || ""),
      versionCode: parseCode(injected.versionCode)
    };
    try {
      var App = root.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App;
      if (App && typeof App.getInfo === "function") {
        return withTimeout(Promise.resolve(App.getInfo()), 2000).then(function (info) {
          return {
            versionName: String((info && (info.version || info.versionName)) || fromInjected.versionName || ""),
            versionCode: parseCode(info && (info.build || info.versionCode)) || fromInjected.versionCode
          };
        }).catch(function () {
          return fromInjected.versionName || fromInjected.versionCode ? fromInjected : null;
        });
      }
    } catch (e) {}
    if (fromInjected.versionName || fromInjected.versionCode) return Promise.resolve(fromInjected);
    return Promise.resolve(null);
  }

  function heroSvg() {
    return (
      '<svg viewBox="0 0 360 168" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="bmUpdGold" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#f0d79a"/><stop offset="1" stop-color="#b8933f"/>' +
          '</linearGradient>' +
          '<linearGradient id="bmUpdGreen" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#1f6b52"/><stop offset="1" stop-color="#0f3d2e"/>' +
          '</linearGradient>' +
          '<radialGradient id="bmUpdGlow" cx="50%" cy="40%" r="55%">' +
            '<stop offset="0" stop-color="#fff" stop-opacity=".9"/>' +
            '<stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="360" height="168" fill="url(#bmUpdGlow)"/>' +
        '<g fill="#d7c7a4" opacity=".35">' +
          '<circle cx="28" cy="24" r="2"/><circle cx="52" cy="24" r="2"/><circle cx="76" cy="24" r="2"/><circle cx="100" cy="24" r="2"/>' +
          '<circle cx="260" cy="24" r="2"/><circle cx="284" cy="24" r="2"/><circle cx="308" cy="24" r="2"/><circle cx="332" cy="24" r="2"/>' +
          '<circle cx="28" cy="144" r="2"/><circle cx="52" cy="144" r="2"/><circle cx="308" cy="144" r="2"/><circle cx="332" cy="144" r="2"/>' +
        '</g>' +
        '<rect x="128" y="14" width="104" height="140" rx="18" fill="#1a140c" stroke="#e6c77a" stroke-width="2"/>' +
        '<rect x="136" y="24" width="88" height="120" rx="12" fill="#140f09"/>' +
        '<rect x="164" y="28" width="32" height="6" rx="3" fill="#2a2116"/>' +
        '<path d="M196 52a16 16 0 1 0 10 27 14 14 0 1 1-10-27z" fill="url(#bmUpdGold)"/>' +
        '<rect x="148" y="86" width="64" height="28" rx="6" fill="url(#bmUpdGreen)"/>' +
        '<path d="M148 90c10-16 54-16 64 0" fill="url(#bmUpdGreen)"/>' +
        '<rect x="174" y="96" width="12" height="18" rx="6" fill="#f0d79a"/>' +
        '<text x="180" y="132" text-anchor="middle" font-family="Manrope,Segoe UI,sans-serif" font-size="9" font-weight="800" fill="#f0d79a">Best Muslim</text>' +
      '</svg>'
    );
  }

  function playBadge() {
    return (
      '<svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">' +
        '<path d="M1.2 1.4c-.4.3-.6.8-.6 1.5v18.2c0 .7.2 1.2.6 1.5l10.3-10.6L1.2 1.4z" fill="#32bbff"/>' +
        '<path d="M15.7 8.3 12 12l3.7 3.7 4.4-2.5c.8-.5.8-1.9 0-2.4l-4.4-2.5z" fill="#fbbc04"/>' +
        '<path d="M1.2 22.6c.5.4 1.3.4 2.1 0L15.7 15.7 12 12 1.2 22.6z" fill="#ea4335"/>' +
        '<path d="M1.2 1.4 12 12l3.7-3.7L3.3 1.4C2.5 1 1.7 1 1.2 1.4z" fill="#34a853"/>' +
      '</svg>'
    );
  }

  function ensureCss() {
    if (document.getElementById("bmAppUpdateCss")) return;
    var l = document.createElement("link");
    l.id = "bmAppUpdateCss";
    l.rel = "stylesheet";
    l.href = "bm-app-update.css";
    document.head.appendChild(l);
  }

  function storeUrl(cfg) {
    var custom = cfg && cfg.store_url;
    return custom || HTTPS;
  }

  function openStore(cfg) {
    var https = storeUrl(cfg);
    var market = MARKET;
    var opened = false;
    function fallback() {
      if (opened) return;
      opened = true;
      try { root.location.href = https; } catch (e) {
        try { root.open(https, "_blank"); } catch (e2) {}
      }
    }
    try {
      var App = root.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App;
      if (App && typeof App.openUrl === "function") {
        App.openUrl({ url: market }).catch(function () {
          App.openUrl({ url: https }).catch(fallback);
        });
        setTimeout(fallback, 1400);
        return;
      }
    } catch (e) {}
    try {
      root.location.href = market;
    } catch (e3) {}
    setTimeout(fallback, 1200);
  }

  function hide() {
    var el = document.getElementById("bmAppUpdate");
    if (!el) return;
    el.classList.remove("on");
    visible = false;
    forcedOpen = false;
    setTimeout(function () {
      if (el && !el.classList.contains("on")) el.hidden = true;
    }, 280);
  }

  function blockForced(e) {
    if (!forcedOpen) return;
    e.preventDefault();
    e.stopPropagation();
    try { history.pushState({ bmUpd: 1 }, "", location.href); } catch (err) {}
  }

  function render(decision) {
    ensureCss();
    var cfg = decision.config || {};
    var mode = decision.mode;
    var title = cfg.title || t("update.title");
    var body = cfg.message || t(mode === "forced" ? "update.body.force" : "update.body.soft");
    var later = t("update.later");
    var playAria = t("update.play");

    var el = document.getElementById("bmAppUpdate");
    if (!el) {
      el = document.createElement("div");
      el.id = "bmAppUpdate";
      el.className = "bm-upd";
      el.hidden = true;
      document.body.appendChild(el);
    }
    el.hidden = false;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "bmAppUpdateTitle");
    el.innerHTML =
      '<div class="bm-upd-card">' +
        '<div class="bm-upd-hero">' + heroSvg() + "</div>" +
        '<div class="bm-upd-title" id="bmAppUpdateTitle" role="heading" aria-level="2"></div>' +
        '<p class="bm-upd-body" id="bmAppUpdateBody"></p>' +
        '<button type="button" class="bm-upd-play" id="bmAppUpdatePlay"></button>' +
        (mode === "optional"
          ? '<button type="button" class="bm-upd-later" id="bmAppUpdateLater"></button>'
          : "") +
      "</div>";

    el.querySelector("#bmAppUpdateTitle").textContent = title;
    el.querySelector("#bmAppUpdateBody").textContent = body;
    var play = el.querySelector("#bmAppUpdatePlay");
    play.setAttribute("aria-label", playAria);
    play.innerHTML = playBadge() +
      '<span class="bm-upd-play-copy"><span class="bm-upd-play-kicker">GET IT ON</span><span class="bm-upd-play-name">Google Play</span></span>';
    play.onclick = function () { openStore(cfg); };

    if (mode === "optional") {
      var laterBtn = el.querySelector("#bmAppUpdateLater");
      laterBtn.textContent = later;
      laterBtn.onclick = function () {
        markSoft(decision);
        hide();
      };
      el.onclick = function (ev) {
        if (ev.target === el) {
          markSoft(decision);
          hide();
        }
      };
    } else {
      el.onclick = function (ev) {
        if (ev.target === el) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      };
    }

    forcedOpen = mode === "forced";
    visible = true;
    lastDecision = decision;
    requestAnimationFrame(function () { el.classList.add("on"); });
    if (forcedOpen) {
      try { history.pushState({ bmUpd: 1 }, "", location.href); } catch (e) {}
    }
  }

  function applyDecision(decision) {
    if (!decision || !decision.show) {
      if (visible && !forcedOpen) hide();
      return decision;
    }
    if (decision.mode === "optional" && !softAllowed(decision) && !previewMode()) {
      return decision;
    }
    render(decision);
    return decision;
  }

  function check(reason) {
    var preview = previewMode();
    if (preview) {
      applyDecision({
        show: true,
        mode: preview === "forced" ? "forced" : "optional",
        reason: "preview",
        config: {
          title: "",
          message: "",
          store_url: HTTPS,
          latest_version_code: 999,
          force_update: preview === "forced"
        }
      });
      return Promise.resolve(lastDecision);
    }

    if (!isAndroidNative()) return Promise.resolve({ show: false, reason: "not-android-native" });
    if (checking) return Promise.resolve(lastDecision);
    checking = true;

    return Promise.all([currentVersion(), fetchRemoteConfig().catch(function () { return null; })])
      .then(function (pair) {
        var current = pair[0];
        var remote = pair[1];
        if (!remote) return { show: false, mode: "none", reason: "remote-failed" };
        var decision = decide(current, remote);
        decision.checkReason = reason || "launch";
        return applyDecision(decision);
      })
      .catch(function () {
        return { show: false, mode: "none", reason: "error-fail-open" };
      })
      .then(function (d) {
        checking = false;
        return d;
      });
  }

  function onResume() {
    if (document.hidden) return;
    check("resume");
  }

  function bindLifecycle() {
    document.addEventListener("visibilitychange", onResume);
    root.addEventListener("focus", onResume);
    try {
      var App = root.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App;
      if (App && typeof App.addListener === "function") {
        App.addListener("appStateChange", function (state) {
          if (state && state.isActive) check("resume");
        });
        App.addListener("resume", function () { check("resume"); });
      }
    } catch (e) {}
    document.addEventListener("rk:lang", function () {
      if (visible && lastDecision) render(lastDecision);
    });
    root.addEventListener("popstate", function (e) {
      if (forcedOpen) {
      blockForced(e);
      e.stopImmediatePropagation();
    }
    }, true);
    document.addEventListener("keydown", function (e) {
      if (forcedOpen && (e.key === "Escape" || e.key === "Backspace")) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  function boot() {
    bindLifecycle();
    check("launch");
  }

  var api = {
    check: check,
    decide: decide,
    cmpVersion: cmpVersion,
    normalizeConfig: normalizeConfig,
    isAndroidNative: isAndroidNative,
    isIOS: isIOS,
    previewMode: previewMode,
    hide: hide,
    openStore: openStore,
    softAllowed: softAllowed
  };

  root.BMAppUpdate = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
  }
})(typeof window !== "undefined" ? window : globalThis);
