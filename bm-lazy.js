/*! Best Muslim — keep heavy features off the first paint.
 *  Home cards (Hari ini, growth) start after window load.
 *  Jejak Nur, the guide, and admin load the first time their page opens.
 *  Best Muslim Manasik registers only when the dev flag is on, and its
 *  script loads only when #manasik is opened. */
(function () {
  "use strict";
  var FEATS = {
    target: { js: "bm-target-harian.js", css: "bm-target-harian.css", global: "BmTargetHarian" },
    growth: { js: "bm-growth.js", css: "bm-growth.css", global: "BmGrowth", needs: ["target"] },
    jejak: { js: "bm-jejak-nur.js", css: "bm-jejak-nur.css", global: "RKJejakNur" },
    panduan: { js: "bm-panduan.js", css: "bm-panduan.css", global: "BmPanduan" },
    admin: { js: "bm-admin89.js", css: "bm-admin89.css", global: "RKAdmin" }
  };
  var jobs = Object.create(null);

  function loadCss(href) {
    return new Promise(function (res) {
      if (document.querySelector('link[data-bm-lazy="' + href + '"]')) { res(); return; }
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      l.setAttribute("data-bm-lazy", href);
      l.onload = function () { res(); };
      l.onerror = function () { res(); };
      document.head.appendChild(l);
    });
  }

  function loadJs(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = function () { res(); };
      s.onerror = function () { rej(new Error(src)); };
      document.head.appendChild(s);
    });
  }

  function ready(name) {
    var f = FEATS[name];
    return !!(f && window[f.global]);
  }

  function ensure(name) {
    if (jobs[name]) return jobs[name];
    var f = FEATS[name];
    if (!f) return Promise.resolve();
    var chain = Promise.resolve();
    (f.needs || []).forEach(function (n) {
      chain = chain.then(function () { return ensure(n); });
    });
    jobs[name] = chain.then(function () {
      if (ready(name)) return;
      var seq = f.css ? loadCss(f.css).then(function () { return loadJs(f.js); }) : loadJs(f.js);
      return seq.then(function () {
        try { document.dispatchEvent(new CustomEvent("bm:module", { detail: name })); } catch (e) {}
      });
    }).catch(function (err) {
      delete jobs[name];
      return Promise.reject(err);
    });
    return jobs[name];
  }

  var PAGE = {
    "jejak-nur": ["jejak"],
    profil: ["jejak"],
    panduan: ["panduan"],
    admin: ["admin"],
    settings: ["panduan", "admin"],
    quran: ["panduan"],
    mushaf: ["panduan"]
  };

  /* Captured before the app rewrites the hash to #beranda. */
  var rafiqHashAtBoot = (location.hash || "").replace(/^#/, "");

  function rafiqFlagOn() {
    try {
      var q = new URLSearchParams(location.search || "");
      var f = q.get("flag");
      if (f === "manasik") localStorage.setItem("bm_rafiq_manasik", "1");
      else if (f === "manasik-off") localStorage.removeItem("bm_rafiq_manasik");
      if (f === "manasik-asr") localStorage.setItem("bm_rafiq_manasik_asr", "1");
      else if (f === "manasik-asr-off") localStorage.removeItem("bm_rafiq_manasik_asr");
      return localStorage.getItem("bm_rafiq_manasik") === "1";
    } catch (e) {
      return false;
    }
  }

  if (rafiqFlagOn()) {
    FEATS.manasikCore = { js: "manasik/rafiq-core.js", global: "RafiqManasikCore" };
    FEATS.manasik = { js: "bm-rafiq-manasik.js", css: "bm-rafiq-manasik.css", global: "BmRafiqManasik", needs: ["manasikCore"] };
    PAGE.manasik = ["manasik"];
  }

  function missing(p) {
    if (p === "admin" && window.BM_STORE_BUILD) return [];
    return (PAGE[p] || []).filter(function (n) { return !ready(n); });
  }

  function wrapGo() {
    if (!window.go || window.go._bmLazy) return !!window.go;
    var inner = window.go;
    function wrapped(p) {
      var miss = missing(p);
      if (miss.length) {
        Promise.all(miss.map(ensure)).then(function () {
          try { window.go(p); } catch (e) {}
        }).catch(function () {});
        return;
      }
      return inner.apply(this, arguments);
    }
    wrapped._bmLazy = 1;
    window.go = wrapped;
    return true;
  }

  function entryLang() {
    try {
      var raw = JSON.parse(localStorage.getItem("rk_lang") || '"id"');
      return raw === "ar" ? "ar" : "id";
    } catch (e) { return "id"; }
  }

  function entryCopy() {
    if (entryLang() === "ar") {
      return { sub: "المناسك، السفر", title: "مناسك بست مسلم", lead: "من الركن ٥: مناسك الحج والعمرة وباقات السفر.", badge: "جديد" };
    }
    return { sub: "Manasik, travel", title: "Best Muslim Manasik", lead: "Buka lewat Rukun 5 (Haji/Umrah): Manasik Haji, Manasik Umrah, dan Paket travel.", badge: "Baru" };
  }

  function entryCss() {
    if (document.getElementById("bmManasikEntryCss")) return;
    var st = document.createElement("style");
    st.id = "bmManasikEntryCss";
    st.textContent = "#bmManasikCard.mx-row{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;border:1px solid var(--line2);background:linear-gradient(160deg,rgba(201,162,74,.14),rgba(201,162,74,.03)),var(--glass);text-align:start;width:100%;color:var(--fg);font:inherit;cursor:pointer}#bmManasikCard b{display:block;font-size:15px;font-weight:800;color:#f7eedb}#bmManasikCard small{display:block;font-size:12.5px;color:var(--fg3);margin-top:2px;line-height:1.35}#bmManasikCard .mx-i{width:46px;height:46px;border-radius:16px;display:grid;place-items:center;flex:none;border:1px solid var(--line2);background:var(--glass2)}#bmManasikCard img{width:36px;height:36px;display:block}#bmManasikCard .mx-ct{margin-inline-start:auto;display:inline-flex;align-items:center;height:18px;padding:0 8px;border-radius:9px;background:linear-gradient(180deg,#e6c77a,#c9a24a);color:#1a1208;font-size:9.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}#bbHomeRow .mx-hl{position:relative}#bbHomeRow .mx-hl i{box-shadow:0 0 0 2px rgba(230,199,122,.55),0 0 18px rgba(230,199,122,.35);border-radius:18px}#bbHomeRow .mx-hl small{color:#e6c77a}";
    document.head.appendChild(st);
  }

  function armCardIcon(img) {
    if (!img || img.getAttribute("src")) return;
    var kick = function () { img.src = "manasik/ikon/manasik.webp"; };
    if (document.readyState === "complete" && window.requestIdleCallback) requestIdleCallback(kick);
    else window.addEventListener("load", function () { setTimeout(kick, 1); });
  }

  var decorating = false;
  function decorateEntry() {
    if (decorating || !rafiqFlagOn()) return;
    decorating = true;
    try { decorateEntryNow(); } finally { decorating = false; }
  }
  function decorateEntryNow() {
    entryCss();
    var L = entryCopy();
    var btn = document.querySelector('#bbHomeRow [data-rukun="5"]');
    if (btn) {
      var small = btn.querySelector("small");
      if (small && small.textContent !== L.sub) small.textContent = L.sub;
      if (btn.getAttribute("data-go") !== "manasik") btn.setAttribute("data-go", "manasik");
      if (!btn.classList.contains("mx-hl")) btn.classList.add("mx-hl");
      var aria = "Rukun 5: Haji/Umrah · " + L.sub;
      if (btn.getAttribute("aria-label") !== aria) btn.setAttribute("aria-label", aria);
    }
    var row = document.getElementById("bbHomeRow");
    if (!row || !row.parentNode) return;
    var card = document.getElementById("bmManasikCard");
    if (!card) {
      card = document.createElement("button");
      card.type = "button";
      card.id = "bmManasikCard";
      card.className = "mx-row";
      card.setAttribute("data-go", "manasik");
    }
    row.insertAdjacentElement("afterend", card);
    card.innerHTML = '<span class="mx-i"><img alt="" width="36" height="36" decoding="async"></span><span style="flex:1"><b></b><small></small></span><span class="mx-ct"></span>';
    card.querySelector("b").textContent = L.title;
    card.querySelector("small").textContent = L.lead;
    card.querySelector(".mx-ct").textContent = L.badge;
    armCardIcon(card.querySelector("img"));
  }

  function patchHome() {
    var KR = window.KusyuRukun;
    if (!KR || typeof KR.homeRow !== "function") return false;
    if (!KR.homeRow._bmMan) {
      var inner = KR.homeRow;
      function wrapped() {
        var out = inner.apply(this, arguments);
        decorateEntry();
        return out;
      }
      wrapped._bmMan = 1;
      KR.homeRow = wrapped;
    }
    decorateEntry();
    return true;
  }

  function watchEntry() {
    var n = 0;
    function arm() {
      patchHome();
      var row = document.getElementById("bbHomeRow");
      if (!row) return false;
      decorateEntry();
      if (!row._bmManWatch) {
        row._bmManWatch = 1;
        try {
          new MutationObserver(function () { decorateEntry(); }).observe(row, { childList: true, subtree: true });
        } catch (e) {}
      }
      return true;
    }
    (function retry() {
      if (arm() || n > 40) return;
      n += 1;
      setTimeout(retry, 50);
    })();
    document.addEventListener("rk:lang", function () { decorateEntry(); });
  }

  function openManasik() {
    ensure("manasik").then(function () {
      if (window.BmRafiqManasik && window.BmRafiqManasik.open) window.BmRafiqManasik.open();
    }).catch(function () {});
  }

  function boot() {
    wrapGo();
    /* Nav and other modules wrap go on DOMContentLoaded and again ~800ms later. Stay outside that chain. */
    setTimeout(wrapGo, 1200);
    if (rafiqFlagOn()) {
      watchEntry();
      if (rafiqHashAtBoot === "manasik") setTimeout(openManasik, 0);
      window.addEventListener("hashchange", function () {
        if (!rafiqFlagOn()) return;
        if ((location.hash || "").replace(/^#/, "") === "manasik") openManasik();
      });
    }
    var home = function () {
      ensure("target").then(function () { return ensure("growth"); }).catch(function () {});
    };
    if (document.readyState === "complete") setTimeout(home, 1);
    else window.addEventListener("load", function () { setTimeout(home, 1); });
  }

  window.BMLazy = { ensure: ensure, ready: ready };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
