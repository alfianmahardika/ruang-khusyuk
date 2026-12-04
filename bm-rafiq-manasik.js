/*! Rafiq Manasik — skeleton screens. Loaded only when #manasik is opened.
 *  On-device only: no account, no upload, no Web Speech, no cloud audio. */
(function () {
  "use strict";

  var Core = window.RafiqManasikCore;
  if (!Core) return;

  var UI = {
    id: {
      kicker: "Kerangka internal",
      title: "Rafiq Manasik",
      lead: "Pelatih manasik sebelum berangkat. Teks di bawah bertanda PLACEHOLDER, bukan naskah resmi.",
      separate: "Halaman ini terpisah dari pembanding paket perjalanan.",
      local: "Semua latihan tetap di perangkat ini. Tidak ada unggahan dan tidak perlu akun.",
      loading: "Memuat paket lokal…",
      badPack: "Paket lokal tidak lolos pemeriksaan. Latihan tidak ditampilkan.",
      materi: "Materi",
      sim: "Simulasi offline",
      quiz: "Kuis offline",
      pre: "Tes awal",
      post: "Tes akhir",
      recite: "Dengar dan ulangi",
      export: "Ekspor agregat",
      elderlyOn: "Mode lansia: nyala",
      elderlyOff: "Mode lansia: mati",
      home: "Ke Beranda",
      back: "Kembali",
      next: "Lanjut",
      prev: "Sebelumnya",
      skip: "Lewati",
      submit: "Kirim",
      listen: "Dengar",
      repeat: "Ulangi",
      audioMissing: "Berkas audio contoh belum disertakan. Referensi lokal:",
      repeatMsg: "Ulangi pelan. Tidak ada rekaman, dan tidak ada yang diunggah.",
      asrHidden: "Koreksi suara tidak aktif.",
      asrStub: "Antarmuka koreksi di perangkat belum diimplementasikan.",
      asrTry: "Coba antarmuka koreksi",
      aid: "Ini alat bantu latihan, bukan penentu sahnya ibadah.",
      external: "Buka aplikasi resmi (nonaktif)",
      wipe: "Hapus data di HP ini",
      wipeAsk: "Hapus skor dan ID lokal modul ini?",
      wipeYes: "Ya, hapus",
      wipeNo: "Batal",
      wiped: "Data modul di HP ini sudah dihapus.",
      locked: "Sudah terkirim. Tahap ini terkunci.",
      preBlocked: "Tes awal tidak dibuka lagi setelah tes akhir.",
      needConf: "Pilih keyakinan 1 sampai 5, lalu kirim.",
      score: "Skor latihan",
      of: "dari",
      conf: "Keyakinan",
      source: "Sumber",
      grade: "Derajat",
      madhhab: "Mazhab",
      trSrc: "Sumber terjemahan",
      empty: "kosong",
      step: "Langkah",
      simLead: "Latihan urutan di rumah. Bukan penghitung di lokasi ibadah.",
      exportLead: "Berkas agregat saja. Tidak ada nama, dan tidak dikirim ke mana pun.",
      threshold: "Angka satu perangkat ini belum cukup untuk laporan kelompok (batas 10).",
      qr: "Muatan kode QR",
      download: "Unduh berkas agregat",
      downloaded: "Berkas disiapkan di perangkat ini.",
      langId: "Indonesia",
      langAr: "العربية",
      noTimer: "Tidak ada batas waktu."
    },
    ar: {
      kicker: "هيكل داخلي",
      title: "رفيق المناسك",
      lead: "مدرّب المناسك قبل السفر. النصوص أدناه موسومة بـ PLACEHOLDER وليست نصًا رسميًا.",
      separate: "هذه الصفحة منفصلة عن مقارنة باقات السفر.",
      local: "كل التدريب يبقى على هذا الجهاز. لا رفع ولا حاجة إلى حساب.",
      loading: "جارٍ قراءة الحزمة المحلية…",
      badPack: "الحزمة المحلية لم تجتز الفحص. لن يُعرض التدريب.",
      materi: "المادة",
      sim: "محاكاة دون اتصال",
      quiz: "اختبار دون اتصال",
      pre: "اختبار قبلي",
      post: "اختبار بعدي",
      recite: "استمع ثم أعد",
      export: "تصدير المجموع",
      elderlyOn: "وضع كبار السن: يعمل",
      elderlyOff: "وضع كبار السن: متوقف",
      home: "إلى الرئيسية",
      back: "رجوع",
      next: "التالي",
      prev: "السابق",
      skip: "تخطَّ",
      submit: "إرسال",
      listen: "استمع",
      repeat: "أعد",
      audioMissing: "ملف الصوت التجريبي غير مرفق. المرجع المحلي:",
      repeatMsg: "أعد بهدوء. لا تسجيل، ولا شيء يُرفع.",
      asrHidden: "تصحيح الصوت غير مفعّل.",
      asrStub: "واجهة التصحيح على الجهاز غير مُنفَّذة.",
      asrTry: "جرّب واجهة التصحيح",
      aid: "هذه مساعدة تدريبية، وليست حكمًا على صحة العبادة.",
      external: "فتح التطبيق الرسمي (معطّل)",
      wipe: "احذف البيانات على هذا الجهاز",
      wipeAsk: "حذف الدرجات والمعرّف المحلي لهذه الوحدة؟",
      wipeYes: "نعم، احذف",
      wipeNo: "إلغاء",
      wiped: "حُذفت بيانات الوحدة على هذا الجهاز.",
      locked: "أُرسل من قبل. هذه المرحلة مقفلة.",
      preBlocked: "لا يُفتح الاختبار القبلي بعد الاختبار البعدي.",
      needConf: "اختر الثقة من 1 إلى 5 ثم أرسل.",
      score: "درجة التدريب",
      of: "من",
      conf: "الثقة",
      source: "المصدر",
      grade: "الدرجة",
      madhhab: "المذهب",
      trSrc: "مصدر الترجمة",
      empty: "فارغ",
      step: "خطوة",
      simLead: "تمرين الترتيب في البيت. ليس عدّادًا في موضع العبادة.",
      exportLead: "ملف مجموع فقط. بلا اسم، ولا يُرسل إلى أي جهة.",
      threshold: "جهاز واحد لا يكفي لتقرير مجموعة (الحد 10).",
      qr: "حمولة رمز QR",
      download: "تنزيل ملف المجموع",
      downloaded: "جُهّز الملف على هذا الجهاز.",
      langId: "Indonesia",
      langAr: "العربية",
      noTimer: "لا حدّ زمني."
    }
  };

  var storage = {
    getItem: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    setItem: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    removeItem: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  var S = {
    screen: "start",
    pack: null,
    packError: "",
    lang: "id",
    elderly: false,
    stepId: "",
    simIndex: 0,
    simPicks: {},
    simCorrect: 0,
    simDone: false,
    quizOrder: [],
    quizPicks: {},
    quizResult: null,
    assessPhase: "pre",
    assessOrder: [],
    assessPicks: {},
    confidence: 0,
    assessMsg: "",
    audioNote: "",
    reciteNote: "",
    asrNote: "",
    wipeArm: false,
    exportText: "",
    qr: "",
    live: ""
  };

  var lastAction = 0;

  function appLang() {
    try {
      if (typeof window.lang === "function") {
        var live = window.lang();
        if (live === "ar") return "ar";
      }
      var raw = localStorage.getItem("rk_lang");
      if (!raw) return "id";
      return JSON.parse(raw) === "ar" ? "ar" : "id";
    } catch (e) {
      return "id";
    }
  }

  function t(key) {
    var pack = UI[S.lang] || UI.id;
    return pack[key] || UI.id[key] || key;
  }

  function tx(loc) {
    if (!loc) return "";
    return S.lang === "ar" ? (loc.ar || loc.id || "") : (loc.id || loc.ar || "");
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function guarded() {
    var now = Date.now();
    if (now - lastAction < 400) return true;
    lastAction = now;
    return false;
  }

  function mount() {
    var sec = document.getElementById("page-manasik");
    if (!sec) {
      sec = document.createElement("section");
      sec.id = "page-manasik";
      sec.className = "page";
      sec.setAttribute("aria-label", "Rafiq Manasik");
      var host = document.getElementById("view") || document.body;
      host.appendChild(sec);
    }
    if (!sec.querySelector(".rm-shell")) {
      sec.innerHTML = '<div class="rm-shell"></div>';
    }
    if (!sec._rmBound) {
      sec._rmBound = 1;
      sec.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-rm]");
        if (!btn || !sec.contains(btn)) return;
        onClick(btn);
      });
    }
    return sec;
  }

  function open() {
    var sec = mount();
    document.querySelectorAll(".page").forEach(function (p) {
      p.classList.toggle("on", p.id === "page-manasik");
    });
    document.querySelectorAll("#nav button").forEach(function (b) { b.classList.remove("on"); });
    var view = document.getElementById("view");
    if (view) view.scrollTop = 0;
    try { history.replaceState(history.state, "", "#manasik"); } catch (e) {}
    if (!sec.querySelector(".rm-shell").childElementCount) render();
  }

  function hookGo() {
    if (!window.go || window.go._rafiq) return;
    var prev = window.go;
    function wrapped(p) {
      if (p === "manasik") { open(); return; }
      return prev.apply(this, arguments);
    }
    wrapped._rafiq = 1;
    window.go = wrapped;
  }

  function syncFromStore() {
    S.lang = Core.pickLang(storage, appLang());
    S.elderly = Core.elderlyOn(storage);
    var st = Core.readState(storage);
    S.stepId = st.stepId || "";
    S.simIndex = st.simIndex || 0;
  }

  function loadPack() {
    var url = Core.PACK_PATH;
    if (!/^manasik\/[a-z0-9./_-]+$/.test(url)) {
      S.packError = "bad";
      render();
      return;
    }
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("http");
      return r.json();
    }).then(function (pack) {
      if (!Core.validatePack(pack).ok) throw new Error("validate");
      return Core.verifyChecksum(pack).then(function (c) {
        if (!c.ok) throw new Error("checksum");
        S.pack = pack;
        S.packError = "";
        syncFromStore();
        render();
      });
    }).catch(function () {
      S.pack = null;
      S.packError = "bad";
      render();
    });
  }

  function quizByKind(kind) {
    var list = (S.pack && S.pack.quizzes) || [];
    for (var i = 0; i < list.length; i++) if (list[i].kind === kind) return list[i];
    return null;
  }

  function itemById(items, id) {
    for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
    return null;
  }

  function stepsSorted() {
    return (S.pack.steps || []).slice().sort(function (a, b) { return a.order - b.order; });
  }

  function mark() {
    return '<svg class="rm-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l4.2 12.2H41l-10.2 7.4 3.9 12.2L24 30.6 13.3 37.8l3.9-12.2L7 18.2h12.8z" fill="none" stroke="#D9B86A" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  }

  function top(back) {
    var backBtn = back ? '<button type="button" class="rm-btn" data-rm="back">' + esc(t("back")) + "</button>" : "";
    return '<div class="rm-top">' + mark() + "<div><div class=\"rm-badge\">PLACEHOLDER</div><h1>" + esc(t("title")) + "</h1></div></div>" + backBtn;
  }

  function dalilHtml(d) {
    function row(label, value) {
      var shown = value ? esc(value) : esc(t("empty"));
      return "<b>" + esc(label) + "</b><span>" + shown + "</span>";
    }
    d = d || {};
    return '<div class="rm-meta">' +
      row(t("source"), d.source) +
      row(t("grade"), d.grade) +
      row(t("madhhab"), d.madhhab) +
      row(t("trSrc"), d.translationSource) +
      "</div>";
  }

  function choicesHtml(item, picks, bucket) {
    return '<div class="rm-actions">' + item.choices.map(function (c) {
      var on = picks[item.id] === c.id ? " on" : "";
      return '<button type="button" class="rm-btn' + on + '" data-rm="choice" data-bucket="' + esc(bucket) + '" data-item="' + esc(item.id) + '" data-choice="' + esc(c.id) + '">' + esc(tx(c.label)) + "</button>";
    }).join("") + "</div>";
  }

  function screenStart() {
    var flags = Core.readFlags(storage);
    var elderLabel = S.elderly ? t("elderlyOn") : t("elderlyOff");
    var wipe = S.wipeArm
      ? '<p>' + esc(t("wipeAsk")) + '</p><div class="rm-row"><button type="button" class="rm-btn" data-rm="wipe-yes">' + esc(t("wipeYes")) + '</button><button type="button" class="rm-btn" data-rm="wipe-no">' + esc(t("wipeNo")) + "</button></div>"
      : '<button type="button" class="rm-btn" data-rm="wipe">' + esc(t("wipe")) + "</button>";
    return top(false) +
      '<p class="rm-note">' + esc(tx(S.pack.notice)) + "</p>" +
      "<p>" + esc(t("lead")) + "</p>" +
      "<p>" + esc(t("separate")) + "</p>" +
      "<p>" + esc(t("local")) + "</p>" +
      '<div class="rm-row"><button type="button" class="rm-btn' + (S.lang === "id" ? " on" : "") + '" data-rm="lang" data-lang="id">' + esc(t("langId")) + '</button><button type="button" class="rm-btn' + (S.lang === "ar" ? " on" : "") + '" data-rm="lang" data-lang="ar">' + esc(t("langAr")) + "</button></div>" +
      '<button type="button" class="rm-btn" data-rm="elderly">' + esc(elderLabel) + "</button>" +
      '<div class="rm-actions">' +
      '<button type="button" class="rm-btn gold" data-rm="goto" data-screen="materi">' + esc(t("materi")) + "</button>" +
      '<button type="button" class="rm-btn" data-rm="goto" data-screen="sim">' + esc(t("sim")) + "</button>" +
      '<button type="button" class="rm-btn" data-rm="goto" data-screen="quiz">' + esc(t("quiz")) + "</button>" +
      '<button type="button" class="rm-btn" data-rm="goto" data-screen="assess" data-phase="pre">' + esc(t("pre")) + "</button>" +
      '<button type="button" class="rm-btn" data-rm="goto" data-screen="assess" data-phase="post">' + esc(t("post")) + "</button>" +
      '<button type="button" class="rm-btn" data-rm="goto" data-screen="recite">' + esc(t("recite")) + "</button>" +
      '<button type="button" class="rm-btn" data-rm="goto" data-screen="export">' + esc(t("export")) + "</button>" +
      "</div>" +
      '<button type="button" class="rm-btn" data-rm="external" disabled aria-disabled="true">' + esc(t("external")) + "</button>" +
      wipe +
      (flags.asr ? "" : '<p class="dim">' + esc(t("asrHidden")) + "</p>") +
      '<p class="rm-live" aria-live="polite">' + esc(S.live) + "</p>" +
      '<button type="button" class="rm-btn" data-rm="home">' + esc(t("home")) + "</button>";
  }

  function screenMateri() {
    var steps = stepsSorted();
    var list = steps.map(function (st) {
      var markOn = st.id === S.stepId ? " on" : "";
      return '<button type="button" class="rm-btn' + markOn + '" data-rm="step" data-id="' + esc(st.id) + '">' + esc(t("step")) + " " + st.order + ". " + esc(tx(st.title)) + "</button>";
    }).join("");
    return top(true) + "<h2>" + esc(t("materi")) + "</h2>" + '<div class="rm-actions">' + list + "</div>";
  }

  function currentStep() {
    var steps = stepsSorted();
    for (var i = 0; i < steps.length; i++) if (steps[i].id === S.stepId) return { step: steps[i], index: i, steps: steps };
    return { step: steps[0], index: 0, steps: steps };
  }

  function screenDetail() {
    var cur = currentStep();
    var st = cur.step;
    if (!st) return screenMateri();
    return top(true) +
      "<h2>" + esc(tx(st.title)) + "</h2>" +
      "<p>" + esc(t("step")) + " " + (cur.index + 1) + " / " + cur.steps.length + "</p>" +
      '<p class="rm-card">' + esc(tx(st.body)) + "</p>" +
      dalilHtml(st.dalil) +
      '<button type="button" class="rm-btn" data-rm="audio" data-ref="' + esc(st.audioRef) + '">' + esc(t("listen")) + "</button>" +
      (S.audioNote ? '<p class="rm-live" aria-live="polite">' + esc(S.audioNote) + "</p>" : "") +
      '<div class="rm-row"><button type="button" class="rm-btn" data-rm="step-prev">' + esc(t("prev")) + '</button><button type="button" class="rm-btn gold" data-rm="step-next">' + esc(t("next")) + "</button></div>";
  }

  function screenSim() {
    var steps = stepsSorted();
    if (!steps.length) return screenStart();
    var idx = Math.min(S.simIndex, steps.length - 1);
    var st = steps[idx];
    var qz = quizByKind("simulation");
    var item = null;
    if (qz) {
      for (var i = 0; i < qz.items.length; i++) if (qz.items[i].stepId === st.id) item = qz.items[i];
    }
    var body = top(true) + "<h2>" + esc(t("sim")) + "</h2><p>" + esc(t("simLead")) + "</p><p>" + esc(t("noTimer")) + "</p>" +
      "<p>" + esc(t("step")) + " " + (idx + 1) + " / " + steps.length + "</p>" +
      "<h2>" + esc(tx(st.title)) + "</h2><p class=\"rm-card\">" + esc(tx(st.body)) + "</p>";
    if (item && !S.simDone) body += "<p>" + esc(tx(item.prompt)) + "</p>" + choicesHtml(item, S.simPicks, "sim");
    if (!S.simDone) {
      body += '<div class="rm-row"><button type="button" class="rm-btn" data-rm="sim-skip">' + esc(t("skip")) + '</button><button type="button" class="rm-btn gold" data-rm="sim-next">' + esc(t("next")) + "</button></div>";
    }
    if (S.simDone) body += "<p>" + esc(t("score")) + ": " + S.simCorrect + " " + esc(t("of")) + " " + steps.length + "</p>";
    return body;
  }

  function screenQuiz() {
    var qz = quizByKind("knowledge");
    if (!qz) return screenStart();
    var html = top(true) + "<h2>" + esc(tx(qz.title)) + "</h2><p>" + esc(t("noTimer")) + "</p>";
    S.quizOrder.forEach(function (id) {
      var item = itemById(qz.items, id);
      if (!item) return;
      html += '<div class="rm-card"><p>' + esc(tx(item.prompt)) + "</p>" + choicesHtml(item, S.quizPicks, "quiz") + "</div>";
    });
    html += '<button type="button" class="rm-btn gold" data-rm="submit-quiz">' + esc(t("submit")) + "</button>";
    if (S.quizResult) html += "<p>" + esc(t("score")) + ": " + S.quizResult.correct + " " + esc(t("of")) + " " + S.quizResult.total + "</p>";
    return html;
  }

  function screenAssess() {
    var phase = S.assessPhase === "post" ? "post" : "pre";
    var block = S.pack.assessments[phase];
    var saved = Core.readState(storage).assess[phase];
    var html = top(true) + "<h2>" + esc(tx(block.title)) + "</h2><p>" + esc(t("noTimer")) + "</p><p>" + esc(t("aid")) + "</p>";
    if (saved) {
      html += '<p class="rm-card">' + esc(t("locked")) + "</p><p>" + esc(t("score")) + ": " + saved.correct + " " + esc(t("of")) + " " + saved.total + "</p><p>" + esc(t("conf")) + ": " + (saved.confidence == null ? "—" : saved.confidence) + "</p>";
      return html;
    }
    if (phase === "pre" && Core.readState(storage).assess.post) {
      return html + '<p class="rm-card">' + esc(t("preBlocked")) + "</p>";
    }
    S.assessOrder.forEach(function (id) {
      var item = itemById(block.items, id);
      if (!item) return;
      html += '<div class="rm-card"><p>' + esc(tx(item.prompt)) + "</p>" + choicesHtml(item, S.assessPicks, "assess") + "</div>";
    });
    html += "<p>" + esc(tx(block.confidencePrompt)) + "</p>";
    html += '<div class="rm-row">' + [1, 2, 3, 4, 5].map(function (n) {
      return '<button type="button" class="rm-btn' + (S.confidence === n ? " on" : "") + '" data-rm="conf" data-n="' + n + '">' + n + "</button>";
    }).join("") + "</div>";
    html += '<button type="button" class="rm-btn gold" data-rm="submit-assess">' + esc(t("submit")) + "</button>";
    if (S.assessMsg) html += '<p class="rm-live" aria-live="polite">' + esc(S.assessMsg) + "</p>";
    return html;
  }

  function screenRecite() {
    var r = S.pack.recitation;
    var flags = Core.readFlags(storage);
    var engine = Core.recitationEngine(flags.asr);
    var html = top(true) + "<h2>" + esc(tx(r.title)) + "</h2>" +
      '<p class="rm-card" lang="' + (S.lang === "ar" ? "ar" : "id") + '">' + esc(tx(r.line)) + "</p>" +
      "<p>" + esc(tx(r.disclaimer)) + "</p><p>" + esc(t("aid")) + "</p>" +
      '<div class="rm-row"><button type="button" class="rm-btn" data-rm="audio" data-ref="' + esc(r.audioRef) + '">' + esc(t("listen")) + '</button><button type="button" class="rm-btn gold" data-rm="repeat">' + esc(t("repeat")) + "</button></div>";
    if (S.audioNote) html += '<p class="rm-live" aria-live="polite">' + esc(S.audioNote) + "</p>";
    if (S.reciteNote) html += "<p>" + esc(S.reciteNote) + "</p>";
    if (engine.subFlag) {
      html += '<button type="button" class="rm-btn" data-rm="asr">' + esc(t("asrTry")) + "</button>";
      html += "<p>" + esc(S.asrNote || t("asrStub")) + "</p>";
    } else {
      html += "<p>" + esc(t("asrHidden")) + "</p>";
    }
    return html;
  }

  function screenExport() {
    if (!S.exportText) {
      var agg = Core.aggregate(storage, S.pack.packVersion);
      S.exportText = JSON.stringify(agg, null, 2);
      S.qr = Core.qrPayload(agg);
    }
    return top(true) + "<h2>" + esc(t("export")) + "</h2><p>" + esc(t("exportLead")) + "</p><p>" + esc(t("threshold")) + "</p>" +
      '<button type="button" class="rm-btn gold" data-rm="download">' + esc(t("download")) + "</button>" +
      "<h2>" + esc(t("qr")) + "</h2><pre class=\"rm-export\" id=\"rmQr\">" + esc(S.qr) + "</pre>" +
      '<pre class="rm-export" id="rmAgg">' + esc(S.exportText) + "</pre>" +
      '<p class="rm-live" aria-live="polite">' + esc(S.live) + "</p>";
  }

  function screenHtml() {
    if (S.packError) return top(false) + '<p class="rm-card">' + esc(t("badPack")) + '</p><button type="button" class="rm-btn" data-rm="home">' + esc(t("home")) + "</button>";
    if (!S.pack) return top(false) + "<p>" + esc(t("loading")) + "</p>";
    if (S.screen === "materi") return screenMateri();
    if (S.screen === "detail") return screenDetail();
    if (S.screen === "sim") return screenSim();
    if (S.screen === "quiz") return screenQuiz();
    if (S.screen === "assess") return screenAssess();
    if (S.screen === "recite") return screenRecite();
    if (S.screen === "export") return screenExport();
    return screenStart();
  }

  function render() {
    var sec = mount();
    sec.lang = S.lang === "ar" ? "ar" : "id";
    sec.dir = Core.dirFor(S.lang);
    sec.classList.toggle("rm-elderly", !!S.elderly);
    sec.setAttribute("aria-label", t("title"));
    sec.querySelector(".rm-shell").innerHTML = screenHtml();
  }

  function goScreen(name) {
    S.screen = name;
    S.live = "";
    S.audioNote = "";
    S.wipeArm = false;
    if (name !== "export") { S.exportText = ""; S.qr = ""; }
    render();
  }

  function onClick(btn) {
    var act = btn.getAttribute("data-rm");
    if (btn.disabled) return;
    if ((act === "submit-quiz" || act === "submit-assess" || act === "sim-next" || act === "sim-skip" || act === "step-next" || act === "step-prev" || act === "wipe-yes") && guarded()) return;
    if (act === "home") {
      if (window.go) window.go("beranda");
      return;
    }
    if (act === "back") {
      if (S.screen === "detail") goScreen("materi");
      else goScreen("start");
      return;
    }
    if (act === "lang") {
      var lang = btn.getAttribute("data-lang");
      if (Core.setLang(storage, lang).ok) { S.lang = lang; render(); }
      return;
    }
    if (act === "elderly") {
      S.elderly = Core.setElderly(storage, !S.elderly);
      render();
      return;
    }
    if (act === "goto") {
      var screen = btn.getAttribute("data-screen");
      if (screen === "quiz") {
        var qz = quizByKind("knowledge");
        S.quizOrder = qz ? Core.shuffle(qz.items.map(function (it) { return it.id; })) : [];
        S.quizPicks = {};
        S.quizResult = null;
      }
      if (screen === "sim") {
        S.simPicks = {};
        S.simCorrect = 0;
        S.simDone = false;
        S.simIndex = 0;
        Core.setSimIndex(storage, 0);
      }
      if (screen === "assess") {
        S.assessPhase = btn.getAttribute("data-phase") === "post" ? "post" : "pre";
        var block = S.pack.assessments[S.assessPhase];
        S.assessOrder = Core.shuffle(block.items.map(function (it) { return it.id; }));
        S.assessPicks = {};
        S.confidence = 0;
        S.assessMsg = "";
      }
      if (screen === "recite") { S.reciteNote = ""; S.asrNote = ""; }
      goScreen(screen);
      return;
    }
    if (act === "step") {
      var id = btn.getAttribute("data-id");
      if (Core.setStep(storage, id).ok) S.stepId = id;
      S.audioNote = "";
      goScreen("detail");
      return;
    }
    if (act === "step-prev" || act === "step-next") {
      var cur = currentStep();
      var n = cur.index + (act === "step-next" ? 1 : -1);
      if (n < 0) n = 0;
      if (n >= cur.steps.length) n = cur.steps.length - 1;
      var next = cur.steps[n];
      if (next && Core.setStep(storage, next.id).ok) S.stepId = next.id;
      S.audioNote = "";
      render();
      return;
    }
    if (act === "choice") {
      var bucket = btn.getAttribute("data-bucket");
      var itemId = btn.getAttribute("data-item");
      var choice = btn.getAttribute("data-choice");
      var bag = bucket === "quiz" ? S.quizPicks : bucket === "assess" ? S.assessPicks : S.simPicks;
      bag[itemId] = choice;
      render();
      return;
    }
    if (act === "conf") {
      S.confidence = Number(btn.getAttribute("data-n"));
      render();
      return;
    }
    if (act === "submit-quiz") {
      var knowledge = quizByKind("knowledge");
      var scored = Core.scoreItems(knowledge.items, S.quizPicks);
      var saved = Core.savePractice(storage, "quiz", scored.correct, scored.total);
      if (saved.ok) S.quizResult = saved.record;
      render();
      return;
    }
    if (act === "submit-assess") {
      var phase = S.assessPhase;
      var res = Core.submitAssessment(storage, S.pack, phase, { answers: S.assessPicks, confidence: S.confidence });
      S.assessMsg = res.ok ? (t("score") + ": " + res.result.correct + " " + t("of") + " " + res.result.total) : (res.reason === "confidence" ? t("needConf") : t("locked"));
      render();
      return;
    }
    if (act === "sim-next" || act === "sim-skip") {
      if (S.simDone) return;
      var steps = stepsSorted();
      var idx = Math.min(S.simIndex, steps.length - 1);
      var st = steps[idx];
      var simQ = quizByKind("simulation");
      var qItem = null;
      if (simQ) {
        for (var i = 0; i < simQ.items.length; i++) if (simQ.items[i].stepId === st.id) qItem = simQ.items[i];
      }
      if (act === "sim-skip") {
        if (qItem) delete S.simPicks[qItem.id];
      } else if (qItem && S.simPicks[qItem.id] === qItem.answerId) {
        S.simCorrect += 1;
      }
      if (idx >= steps.length - 1) {
        S.simDone = true;
        Core.savePractice(storage, "sim", S.simCorrect, steps.length);
        Core.setSimIndex(storage, idx);
        render();
        return;
      }
      S.simIndex = idx + 1;
      Core.setSimIndex(storage, S.simIndex);
      render();
      return;
    }
    if (act === "audio") {
      var ref = btn.getAttribute("data-ref") || "";
      S.audioNote = t("audioMissing") + " " + ref;
      render();
      return;
    }
    if (act === "repeat") {
      S.reciteNote = t("repeatMsg");
      render();
      return;
    }
    if (act === "asr") {
      var engine = Core.recitationEngine(true);
      engine.start().then(function () {}, function () { S.asrNote = t("asrStub"); render(); });
      return;
    }
    if (act === "download") {
      try {
        var blob = new Blob([S.exportText], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "rafiq-manasik-agregat.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        S.live = t("downloaded");
      } catch (e) {
        S.live = t("exportLead");
      }
      render();
      return;
    }
    if (act === "wipe") { S.wipeArm = true; render(); return; }
    if (act === "wipe-no") { S.wipeArm = false; render(); return; }
    if (act === "wipe-yes") {
      Core.clearDeviceData(storage);
      S.stepId = "";
      S.simIndex = 0;
      S.quizResult = null;
      S.simDone = false;
      S.wipeArm = false;
      S.live = t("wiped");
      S.lang = Core.pickLang(storage, appLang());
      S.elderly = false;
      render();
    }
  }

  window.BmRafiqManasik = {
    open: open,
    version: "0.0.1"
  };

  hookGo();
  syncFromStore();
  mount();
  open();
  loadPack();
})();
