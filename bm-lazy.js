/*! Best Muslim — keep heavy features off the first paint.
 *  Home cards (Hari ini, growth) start after window load.
 *  Jejak Nur, the guide, and admin load the first time their page opens.
 *  Rafiq Manasik registers only when the dev flag is on, and its script
 *  loads only when #manasik is opened. */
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
    strong.textContent = "Rafiq Manasik";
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
      if (window.BmRafiqManasik && window.BmRafiqManasik.open) window.BmRafiqManasik.open();
    }).catch(function () {});
  }

  function boot() {
    wrapGo();
    /* Nav and other modules wrap go on DOMContentLoaded and again ~800ms later. Stay outside that chain. */
    setTimeout(wrapGo, 1200);
    if (rafiqFlagOn()) {
      watchManasikEntry();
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
