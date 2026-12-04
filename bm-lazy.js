/*! Best Muslim — keep heavy features off the first paint.
 *  Home cards (Hari ini, growth) start after window load.
 *  Jejak Nur, the guide, and admin load the first time their page opens.
 *  Best Muslim Manasik registers only when the dev flag is on.
 *  Its script loads only when the hub is opened, not on Beranda. */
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

  function injectManasikTile() {
    var g = document.getElementById("lnGrid");
    if (!g || g.querySelector("[data-tile=manasik]")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = g.classList.contains("k3-grid") ? "k3-tile" : "v2-tile";
    b.setAttribute("data-tile", "manasik");
    b.setAttribute("data-rafiq-dev", "1");
    var ic = document.createElement("i");
    ic.setAttribute("aria-hidden", "true");
    ic.textContent = "▣";
    var strong = document.createElement("b");
    strong.textContent = "Best Muslim Manasik";
    var small = document.createElement("small");
    small.textContent = "dev";
    b.appendChild(ic);
    b.appendChild(strong);
    b.appendChild(small);
    g.appendChild(b);
  }

  function watchManasikEntry() {
    function arm() {
      var host = document.getElementById("page-lainnya");
      if (!host) return false;
      injectManasikTile();
      if (host._rmWatch) return true;
      host._rmWatch = 1;
      try {
        new MutationObserver(function () { injectManasikTile(); }).observe(host, { childList: true, subtree: true });
      } catch (e) {}
      return true;
    }
    if (arm()) return;
    var n = 0;
    var timer = setInterval(function () {
      n += 1;
      if (arm() || n > 20) clearInterval(timer);
    }, 300);
  }

  function openManasik() {
    ensure("manasik").then(function () {
      if (window.BmRafiqManasik && window.BmRafiqManasik.open) window.BmRafiqManasik.open("hub");
    }).catch(function () {});
  }

  var ENTRY_CSS = "#bmManasikCue{display:flex;align-items:center;gap:12px;width:100%;margin-top:10px;padding:12px 14px;border-radius:20px;border:1px solid var(--line2,rgba(230,199,122,.38));background:linear-gradient(160deg,rgba(201,162,74,.14),rgba(201,162,74,.03)),var(--glass);color:var(--fg);font:inherit;text-align:start;cursor:pointer}" +
    "#bmManasikCue .mx-i{position:relative;width:46px;height:46px;border-radius:16px;display:grid;place-items:center;flex:none;background:radial-gradient(110% 100% at 30% 10%,rgba(255,244,200,.20),rgba(230,199,122,.07) 55%,transparent),linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.015)),var(--glass2);border:1px solid var(--line2,rgba(230,199,122,.38));box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 6px 14px rgba(0,0,0,.22)}" +
    "#bmManasikCue img{width:36px;height:36px;display:block;object-fit:contain}" +
    "#bmManasikCue b{display:block;font-size:15px;font-weight:800;color:#f7eedb}" +
    "#bmManasikCue small{display:block;font-size:12.5px;color:var(--fg3);margin-top:2px;line-height:1.35;font-weight:500}" +
    "#bmManasikCue .mx-ct{margin-inline-start:auto;display:inline-flex;align-items:center;height:18px;padding:0 8px;border-radius:9px;background:linear-gradient(180deg,#e6c77a,#c9a24a);color:#1a1208;font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;flex:none}" +
    "#bbHomeRow .bm-manasik-pillar small{color:#e6c77a;font-size:8.5px;letter-spacing:-0.03em}" +
    "#bbHomeRow .bm-manasik-pillar i{box-shadow:0 0 0 2px rgba(230,199,122,.55),0 0 18px rgba(230,199,122,.35)!important;border-color:#e6c77a!important}";

  function shellLang() {
    try {
      var raw = localStorage.getItem("rk_lang");
      return raw && JSON.parse(raw) === "ar" ? "ar" : "id";
    } catch (e) {
      return "id";
    }
  }

  function entryCopy() {
    if (shellLang() === "ar") {
      return {
        title: "مناسك بست مسلم",
        sub: "افتح من الركن ٥ (الحج والعمرة): مناسك الحج، مناسك العمرة، وباقات السفر.",
        badge: "جديد",
        pillar: "مناسك، سفر",
        aria: "الركن ٥: الحج والعمرة · مناسك وباقات السفر"
      };
    }
    return {
      title: "Best Muslim Manasik",
      sub: "Buka lewat Rukun 5 (Haji/Umrah): Manasik Haji, Manasik Umrah, dan Paket travel.",
      badge: "Baru",
      pillar: "Manasik, travel",
      aria: "Rukun 5: Haji/Umrah · Manasik dan paket travel"
    };
  }

  function injectEntryCss() {
    if (document.getElementById("bmManasikEntryCss")) return;
    var st = document.createElement("style");
    st.id = "bmManasikEntryCss";
    st.textContent = ENTRY_CSS;
    document.head.appendChild(st);
  }

  function paintManasikEntry() {
    if (!rafiqFlagOn()) return;
    injectEntryCss();
    var copy = entryCopy();
    var row = document.getElementById("bbHomeRow");
    if (row) {
      var pillar = row.querySelector('[data-rukun="5"]');
      if (pillar) {
        pillar.classList.add("bm-manasik-pillar");
        var small = pillar.querySelector("small");
        if (small && small.textContent !== copy.pillar) small.textContent = copy.pillar;
        if (pillar.getAttribute("aria-label") !== copy.aria) pillar.setAttribute("aria-label", copy.aria);
      }
      var existingCue = document.getElementById("bmManasikCue");
      if (existingCue && row.nextElementSibling !== existingCue) row.insertAdjacentElement("afterend", existingCue);
      if (!document.getElementById("bmManasikCue")) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.id = "bmManasikCue";
        btn.setAttribute("data-bm-manasik-open", "1");
        var ic = document.createElement("span");
        ic.className = "mx-i";
        var img = document.createElement("img");
        img.src = "manasik/ikon/manasik.webp";
        img.alt = "";
        img.width = 36;
        img.height = 36;
        img.loading = "lazy";
        img.decoding = "async";
        ic.appendChild(img);
        var tx = document.createElement("span");
        var b = document.createElement("b");
        b.textContent = copy.title;
        var sm = document.createElement("small");
        sm.textContent = copy.sub;
        tx.appendChild(b);
        tx.appendChild(sm);
        var badge = document.createElement("span");
        badge.className = "mx-ct";
        badge.textContent = copy.badge;
        btn.appendChild(ic);
        btn.appendChild(tx);
        btn.appendChild(badge);
        row.insertAdjacentElement("afterend", btn);
      } else {
        var cue = document.getElementById("bmManasikCue");
        var title = cue.querySelector("b");
        var sub = cue.querySelector("small");
        var badgeEl = cue.querySelector(".mx-ct");
        if (title && title.textContent !== copy.title) title.textContent = copy.title;
        if (sub && sub.textContent !== copy.sub) sub.textContent = copy.sub;
        if (badgeEl && badgeEl.textContent !== copy.badge) badgeEl.textContent = copy.badge;
      }
    }
  }

  function watchHomeEntry() {
    function arm() {
      paintManasikEntry();
      var view = document.getElementById("view");
      if (!view || view._bmManasikWatch) return !!document.getElementById("bbHomeRow");
      view._bmManasikWatch = 1;
      try {
        new MutationObserver(function () { paintManasikEntry(); }).observe(view, { childList: true, subtree: true });
      } catch (e) {}
      return !!document.getElementById("bbHomeRow");
    }
    arm();
    setTimeout(arm, 0);
    setTimeout(arm, 400);
  }

  function boot() {
    wrapGo();
    /* Nav and other modules wrap go on DOMContentLoaded and again ~800ms later. Stay outside that chain. */
    setTimeout(wrapGo, 1200);
    if (rafiqFlagOn()) {
      watchManasikEntry();
      watchHomeEntry();
      document.addEventListener("click", function (e) {
        if (!rafiqFlagOn() || !e.target || !e.target.closest) return;
        var pillar = e.target.closest('#bbHomeRow [data-rukun="5"]');
        var cue = e.target.closest("[data-bm-manasik-open]");
        var tile = e.target.closest("[data-tile=manasik]");
        if (!pillar && !cue && !tile) return;
        e.preventDefault();
        e.stopPropagation();
        openManasik();
      }, true);
      document.addEventListener("click", function (e) {
        if (!e.target || !e.target.closest) return;
        if (e.target.closest("[data-l]")) setTimeout(paintManasikEntry, 80);
      });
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
