/*! Best Muslim Manasik — screens from the approved mockups.
 *  Loaded only when #manasik is opened and the dev flag is on.
 *  On-device only: no upload, no Web Speech, no autoplay. */
(function () {
  "use strict";

  var Core = window.RafiqManasikCore;
  var UI_KEY = "bm_manasik_ui";

  var COPY = {
    id: {
      backHome: "← Beranda",
      backHub: "← Haji dan Umrah",
      backUmrah: "← Manasik Umrah",
      backHaji: "← Manasik Haji",
      hubEy: "Rukun 5 · Haji dan Umrah",
      hubTitle: "Haji dan Umrah",
      hubLead: "Pelajari manasik langkah demi langkah, atau bandingkan paket travel berizin.",
      brand: "Best Muslim Manasik",
      offline: "Tanpa internet · data tetap di HP",
      contoh: "contoh",
      haji: "Manasik Haji",
      hajiSub: "7 langkah, dari ihram sampai tahallul",
      umrah: "Manasik Umrah",
      umrahSub: "4 langkah, panduan ringkas",
      sim: "Simulasi",
      quiz: "Kuis",
      elder: "Mode lansia",
      have: "Sudah ada",
      travel: "Paket travel",
      travelSub: "Bandingkan paket umrah dan haji khusus berizin Kemenag",
      umrahEy: "Manasik · Umrah",
      umrahLead: "Ketuk langkah untuk membuka panduan. Kemajuan tersimpan di HP ini.",
      doneOf: "langkah selesai",
      of: "dari",
      step: "Langkah",
      next: "Lanjut",
      continueTo: "Lanjut ke",
      startFrom: "Mulai dari",
      sampleNote: "Judul dan urutan bersifat contoh. Isi resmi menyusul setelah izin konten tersedia.",
      sampleShort: "Judul dan urutan bersifat contoh. Isi resmi menyusul.",
      hajiEy: "Manasik · Haji",
      hajiLead: "7 langkah. Kemajuan tersimpan di HP ini.",
      detailEy: "Langkah",
      audioHint: "Audio tidak diputar otomatis. Ketuk tombol emas untuk mendengarkan.",
      audioMissing: "Berkas contoh belum disertakan. Tidak ada yang diputar dan tidak ada yang diunggah.",
      manual: "Putar manual · 1×",
      summary: "Ringkasan langkah",
      p1: "Contoh poin pertama: penjelasan singkat tentang apa yang dikerjakan pada langkah ini.",
      p2: "Contoh poin kedua: hal yang perlu disiapkan sebelum memulai.",
      p3: "Contoh poin ketiga: pengingat sebelum lanjut ke langkah berikutnya.",
      prev: "← Sebelumnya",
      nextB: "Berikutnya →",
      simEy: "Simulasi · berjalan offline",
      simTitle: "Hitung putaran Thawaf",
      simLead: "Latihan di rumah. Tidak menggantikan bimbingan pembimbing.",
      rounds: "dari 7 putaran",
      roundNext: "berikutnya.",
      roundHint: "Contoh arahan singkat akan tampil di sini.",
      roundBtn: "Putaran berikutnya →",
      reset: "↻ Ulangi dari awal",
      quizEy: "Kuis · Umrah",
      quizTitle: "Uji pemahaman",
      soal: "Soal",
      soalContoh: "soal contoh",
      check: "Periksa jawaban",
      quizNote: "Tanpa skor publik. Hasil hanya tersimpan di HP ini.",
      quizSaved: "Contoh tersimpan di HP ini. Ini bukan penilaian ibadah.",
      resEy: "Hasil · Umrah · contoh data",
      resTitle: "Hasil pemahaman",
      pre: "Pra-tes",
      post: "Pasca-tes",
      up: "Naik",
      poin: "poin",
      topics: "Per topik",
      preLeg: "Pra-tes",
      postLeg: "Pasca-tes",
      idNote: "hanya di HP ini. Tanpa nama atau data pribadi.",
      export: "⇪ Ekspor ringkasan anonim",
      threshold: "Ringkasan kelompok baru dapat dibagikan bila pesertanya minimal 10.",
      done: "Selesai",
      elderOn: "Mode lansia aktif",
      elderSub: "Huruf besar · tombol besar",
      listen: "Dengarkan",
      noAuto: "Tidak diputar otomatis",
      back: "← Kembali",
      forward: "Lanjut →",
      size: "Ukuran huruf"
    },
    ar: {
      backHome: "الرئيسية →",
      backHub: "حج وعمرة →",
      backUmrah: "مناسك العمرة →",
      backHaji: "مناسك الحج →",
      hubEy: "الركن ٥ · الحج والعمرة",
      hubTitle: "الحج والعمرة",
      hubLead: "تعلّم المناسك خطوة بخطوة، أو قارن باقات السفر الموجودة.",
      brand: "مناسك بست مسلم",
      offline: "دون إنترنت · البيانات تبقى في الهاتف",
      contoh: "مثال",
      haji: "مناسك الحج",
      hajiSub: "٧ خطوات، من الإحرام إلى التحلل",
      umrah: "مناسك العمرة",
      umrahSub: "٤ خطوات، دليل مختصر",
      sim: "محاكاة",
      quiz: "اختبار",
      elder: "وضع كبار السن",
      have: "موجود",
      travel: "باقات السفر",
      travelSub: "قارن باقات العمرة والحج الموجودة في التطبيق",
      umrahEy: "مناسك · العمرة",
      umrahLead: "المس الخطوة لفتح الدليل. يُحفظ تقدّمك على هذا الهاتف فقط.",
      doneOf: "خطوة مكتملة من",
      of: "من",
      step: "الخطوة",
      next: "تابع",
      continueTo: "تابع إلى",
      startFrom: "ابدأ من",
      sampleNote: "العناوين والترتيب للتجربة فقط. المحتوى الرسمي لاحقًا بعد توفر الإذن.",
      sampleShort: "العناوين والترتيب للتجربة فقط. المحتوى الرسمي لاحقًا.",
      hajiEy: "مناسك · الحج",
      hajiLead: "٧ خطوات. يُحفظ تقدّمك على هذا الهاتف.",
      detailEy: "الخطوة",
      audioHint: "لا يُشغَّل الصوت تلقائيًا. المس الزر الذهبي للاستماع.",
      audioMissing: "ملف المثال غير مرفق. لا تشغيل ولا رفع.",
      manual: "تشغيل يدوي · ١×",
      summary: "ملخص الخطوة",
      p1: "نقطة مثال أولى: شرح قصير لما يُعمل في هذه الخطوة.",
      p2: "نقطة مثال ثانية: ما يُجهَّز قبل البدء.",
      p3: "نقطة مثال ثالثة: تذكير قبل الانتقال إلى الخطوة التالية.",
      prev: "السابق →",
      nextB: "← التالي",
      simEy: "محاكاة · دون اتصال",
      simTitle: "عدّ أشواط الطواف",
      simLead: "تدريب في البيت. لا يغني عن المرشد.",
      rounds: "من ٧ أشواط",
      roundNext: "التالي.",
      roundHint: "مثال توجيه قصير يظهر هنا.",
      roundBtn: "← الشوط التالي",
      reset: "↺ من البداية",
      quizEy: "اختبار · العمرة",
      quizTitle: "اختبر الفهم",
      soal: "سؤال",
      soalContoh: "سؤال مثال",
      check: "تحقق من الإجابة",
      quizNote: "بلا درجة عامة. النتيجة تبقى في هذا الهاتف.",
      quizSaved: "حُفظ المثال في هذا الهاتف. هذا ليس حكمًا على العبادة.",
      resEy: "النتيجة · العمرة · بيانات مثال",
      resTitle: "نتيجة الفهم",
      pre: "قبل",
      post: "بعد",
      up: "ارتفاع",
      poin: "نقطة",
      topics: "حسب الموضوع",
      preLeg: "قبل",
      postLeg: "بعد",
      idNote: "على هذا الهاتف فقط. بلا اسم ولا بيانات شخصية.",
      export: "⇪ تصدير ملخص بلا هوية",
      threshold: "ملخص المجموعة يُعرض فقط إذا بلغ المشاركون ١٠.",
      done: "تم",
      elderOn: "وضع كبار السن يعمل",
      elderSub: "حرف كبير · زر كبير",
      listen: "استمع",
      noAuto: "لا تشغيل تلقائي",
      back: "رجوع →",
      forward: "← التالي",
      size: "حجم الحرف"
    }
  };

  var TRACKS = {
    umrah: ["ihram", "thawaf", "sai", "tahallul"],
    haji: ["ihram", "arafah", "muzdalifah", "jumrah", "ifadhah", "sai", "tahallul"]
  };
  var NAMES = {
    id: {
      ihram: "Ihram", thawaf: "Thawaf", sai: "Sa'i", tahallul: "Tahallul",
      arafah: "Wukuf Arafah", muzdalifah: "Mabit Muzdalifah", jumrah: "Lempar Jumrah", ifadhah: "Thawaf Ifadhah"
    },
    ar: {
      ihram: "الإحرام", thawaf: "الطواف", sai: "السعي", tahallul: "التحلل",
      arafah: "الوقوف بعرفة", muzdalifah: "المبيت بمزدلفة", jumrah: "رمي الجمرات", ifadhah: "طواف الإفاضة"
    }
  };
  var QUIZ = [0, 1, 2, 3, 4].map(function (i) {
    return {
      id: "Contoh pertanyaan " + (i + 1) + ": bagian manakah yang dikerjakan lebih dulu?",
      ar: "سؤال مثال " + (i + 1) + ": أي جزء يُبدأ به؟"
    };
  });

  var storage = {
    getItem: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    setItem: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    removeItem: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  function blankUi() {
    return { umrahDone: ["ihram"], hajiDone: [], simRound: 3, elderly: false, font: 0 };
  }
  function readUi() {
    try {
      var raw = storage.getItem(UI_KEY);
      if (!raw) return blankUi();
      var o = JSON.parse(raw);
      var b = blankUi();
      b.umrahDone = Array.isArray(o.umrahDone) ? o.umrahDone.filter(function (id) { return TRACKS.umrah.indexOf(id) >= 0; }) : b.umrahDone;
      b.hajiDone = Array.isArray(o.hajiDone) ? o.hajiDone.filter(function (id) { return TRACKS.haji.indexOf(id) >= 0; }) : [];
      b.simRound = Number.isInteger(o.simRound) ? Math.max(0, Math.min(7, o.simRound)) : 3;
      b.elderly = !!o.elderly;
      b.font = o.font === 1 || o.font === -1 ? o.font : 0;
      return b;
    } catch (e) { return blankUi(); }
  }
  function writeUi(ui) { storage.setItem(UI_KEY, JSON.stringify(ui)); }

  var ui = readUi();
  var S = {
    screen: "hub",
    track: "umrah",
    step: 1,
    lang: "id",
    audioOn: false,
    audioNote: "",
    quizIndex: 1,
    quizPick: "b",
    quizNote: "",
    live: ""
  };

  function appLang() {
    try {
      if (typeof window.lang === "function" && window.lang() === "ar") return "ar";
      var raw = localStorage.getItem("rk_lang");
      return raw && JSON.parse(raw) === "ar" ? "ar" : "id";
    } catch (e) { return "id"; }
  }
  function t(k) { return (COPY[S.lang] || COPY.id)[k] || COPY.id[k] || k; }
  function nm(id) { return (NAMES[S.lang] || NAMES.id)[id] || id; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name, size) {
    var cls = size === "l" ? "l" : "s";
    var px = size === "l" ? 58 : 36;
    return '<span class="mx-i ' + cls + '"><img alt="" width="' + px + '" height="' + px + '" decoding="async" loading="lazy" src="manasik/ikon/' + name + '.webp"></span>';
  }
  function doneList() { return S.track === "haji" ? ui.hajiDone : ui.umrahDone; }
  function steps() { return TRACKS[S.track]; }
  function currentIndex() {
    var list = steps();
    var done = doneList();
    for (var i = 0; i < list.length; i++) if (done.indexOf(list[i]) < 0) return i;
    return list.length - 1;
  }
  function n(v) {
    return S.lang === "ar" ? String(v).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }) : String(v);
  }

  function mount() {
    var sec = document.getElementById("page-manasik");
    if (!sec) {
      sec = document.createElement("section");
      sec.id = "page-manasik";
      sec.className = "page";
      sec.setAttribute("aria-label", "Best Muslim Manasik");
      (document.getElementById("view") || document.body).appendChild(sec);
    }
    if (!sec.querySelector(".stack")) sec.innerHTML = '<div class="stack" id="mxRoot"></div>';
    if (!sec._mx) {
      sec._mx = 1;
      sec.addEventListener("click", function (e) {
        var b = e.target.closest("[data-mx]");
        if (!b || !sec.contains(b)) return;
        onClick(b);
      });
    }
    return sec;
  }

  function open(screen) {
    if (screen) S.screen = screen;
    S.lang = appLang();
    var sec = mount();
    document.querySelectorAll(".page").forEach(function (p) { p.classList.toggle("on", p.id === "page-manasik"); });
    document.querySelectorAll("#nav button").forEach(function (b) { b.classList.remove("on"); });
    var view = document.getElementById("view");
    if (view) view.scrollTop = 0;
    try { history.replaceState(history.state, "", "#manasik"); } catch (e) {}
    render();
  }

  function hookGo() {
    if (!window.go || window.go._rafiq) return;
    var prev = window.go;
    function wrapped(p) {
      if (p === "manasik") { open("hub"); return; }
      return prev.apply(this, arguments);
    }
    wrapped._rafiq = 1;
    window.go = wrapped;
  }

  function backBtn(label, dest) {
    return '<div class="row v2-sb"><button class="btn sm ghost" type="button" data-mx="go" data-screen="' + dest + '">' + esc(label) + "</button></div>";
  }
  function waves() {
    var h = [9, 14, 24, 19, 22, 15, 7, 9, 18, 14, 14, 8, 14, 25, 20, 20, 17, 6, 12, 8, 16, 9, 10, 15, 19, 22, 24, 11, 9];
    return '<div class="mx-wv">' + h.map(function (n) { return '<i style="height:' + n + 'px"></i>'; }).join("") + "</div>";
  }

  function screenHub() {
    return backBtn(t("backHome"), "beranda") +
      '<div><div class="eyebrow">' + esc(t("hubEy")) + '</div><h1 style="margin-top:2px">' + esc(t("hubTitle")) + '</h1><p class="muted" style="margin-top:6px;font-size:14px">' + esc(t("hubLead")) + "</p></div>" +
      '<div class="mx-sec">' + icon("manasik", "s") + '<div><div class="eyebrow">' + esc(t("brand")) + '</div><div class="mx-fine">' + esc(t("offline")) + '</div></div><span class="mx-ct" style="margin-inline-start:auto">' + esc(t("contoh")) + "</span></div>" +
      '<button type="button" class="mx-row" data-mx="track" data-track="haji">' + icon("haji", "l") + "<div><b>" + esc(t("haji")) + "</b><small>" + esc(t("hajiSub")) + '</small></div><span class="go">›</span></button>' +
      '<button type="button" class="mx-row" data-mx="track" data-track="umrah">' + icon("umrah", "l") + "<div><b>" + esc(t("umrah")) + "</b><small>" + esc(t("umrahSub")) + '</small></div><span class="go">›</span></button>' +
      '<div class="mx-tools">' +
      '<button type="button" class="mx-tool" data-mx="go" data-screen="sim">' + icon("simulasi", "s") + esc(t("sim")) + "</button>" +
      '<button type="button" class="mx-tool" data-mx="go" data-screen="quiz">' + icon("kuis", "s") + esc(t("quiz")) + "</button>" +
      '<button type="button" class="mx-tool" data-mx="elder">' + icon("lansia", "s") + esc(t("elder")) + "</button></div>" +
      '<div class="mx-sec" style="margin-top:6px"><div class="eyebrow">' + esc(t("have")) + "</div></div>" +
      '<button type="button" class="mx-row plain" data-mx="travel">' + icon("travel", "l") + "<div><b>" + esc(t("travel")) + "</b><small>" + esc(t("travelSub")) + '</small></div><span class="go">›</span></button>';
  }

  function screenList() {
    var list = steps();
    var done = doneList();
    var cur = currentIndex();
    var count = done.length;
    var html = backBtn(t("backHub"), "hub") + '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' +
      esc(S.track === "haji" ? t("hajiEy") : t("umrahEy")) + "</div><h1 style=\"margin-top:2px\">" + esc(S.track === "haji" ? t("haji") : t("umrah")) + "</h1>" +
      (S.track === "haji"
        ? '<p class="muted" style="font-size:13px;margin-top:2px">' + esc(t("hajiLead")) + "</p>"
        : '<p class="muted" style="margin-top:6px;font-size:14px">' + esc(t("umrahLead")) + "</p>") +
      "</div>" + (S.track === "haji" ? icon("haji", "l") : "") + "</div>";
    if (S.track === "umrah") {
      var prog = S.lang === "ar"
        ? "اكتملت " + (count === 1 ? "خطوة واحدة" : n(count) + " خطوات") + " من " + n(list.length)
        : n(count) + " " + t("of") + " " + n(list.length) + " " + t("doneOf");
      html += '<div class="card lit" style="display:flex;align-items:center;gap:14px">' + icon("umrah", "l") +
        '<div style="flex:1"><b style="font-size:15px">' + esc(prog) + '</b><div class="mx-prog" style="margin-top:9px"><i style="width:' + Math.round(100 * count / list.length) + '%"></i></div></div></div>';
    }
    html += '<div style="display:flex;flex-direction:column;gap:8px">';
    list.forEach(function (id, i) {
      var cls = done.indexOf(id) >= 0 ? "done" : i === cur ? "cur" : "";
      var tail = done.indexOf(id) >= 0 || i !== cur ? '<span class="go">' + (S.lang === "ar" ? "‹" : "›") + "</span>" : '<span class="tag">' + esc(t("next")) + "</span>";
      html += '<button type="button" class="mx-step ' + cls + '" style="min-height:68px" data-mx="step" data-i="' + i + '"><span class="n">' +
        (done.indexOf(id) >= 0 ? "✓" : n(i + 1)) + "</span><div><h3>" + esc(nm(id)) + "</h3><small>" + esc(t("step")) + " " + n(i + 1) + "</small></div>" + tail + "</button>";
    });
    html += "</div>";
    var label = count ? t("continueTo") + " " + nm(list[cur]) : t("startFrom") + " " + nm(list[0]);
    if (S.lang === "ar") label = (count ? t("continueTo") : t("startFrom")) + " " + nm(list[count ? cur : 0]);
    html += '<button class="btn gold mx-btn" type="button" data-mx="step" data-i="' + cur + '">' + esc(label) + (S.lang === "ar" ? " ←" : " →") + "</button>";
    html += '<p class="mx-note">' + esc(S.track === "haji" ? t("sampleShort") : t("sampleNote")) + "</p>";
    return html;
  }

  function screenDetail() {
    var list = steps();
    var i = Math.max(0, Math.min(list.length - 1, S.step));
    var id = list[i];
    var bars = list.map(function (_, k) { return '<i class="' + (k <= i ? "on" : "") + '"></i>'; }).join("");
    return backBtn(S.track === "haji" ? t("backHaji") : t("backUmrah"), "list") +
      '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' + esc(S.track === "haji" ? t("haji") : t("umrah")) + " · " + esc(t("detailEy")) + " " + n(i + 1) + " " + esc(t("of")) + " " + n(list.length) + '</div><h1 style="margin-top:2px;font-size:38px">' + esc(nm(id)) + '</h1></div><span class="mx-ct">' + esc(t("contoh")) + "</span></div>" +
      '<div class="mx-seg">' + bars + "</div>" +
      '<div class="card lit" style="display:flex;align-items:center;gap:14px;padding:14px"><button type="button" class="mx-play' + (S.audioOn ? " on" : "") + '" data-mx="audio" aria-label="' + esc(t("listen")) + '"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="#1a1208"></path></svg></button><div class="mx-wave" style="flex:1;min-width:0">' + waves() +
      '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--fg3);margin-top:3px"><span>0:00 / 1:30</span><span>' + esc(t("manual")) + "</span></div></div>" + icon("audio", "s") + "</div>" +
      '<p class="mx-note" style="text-align:start;margin-top:-4px">' + esc(S.audioNote || t("audioHint")) + "</p>" +
      '<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><div style="display:flex;align-items:center;gap:10px">' + icon("materi", "s") + '<h2 style="font-size:22px;font-family:var(--font-display);color:#f7eedb;margin:0">' + esc(t("summary")) + '</h2></div><span class="mx-ct">' + esc(t("contoh")) + "</span></div>" +
      '<div class="mx-pt"><b>1</b><span>' + esc(t("p1")) + "</span></div><div class=\"mx-pt\"><b>2</b><span>" + esc(t("p2")) + "</span></div><div class=\"mx-pt\"><b>3</b><span>" + esc(t("p3")) + "</span></div></div>" +
      '<div style="display:grid;grid-template-columns:1fr 1.2fr;gap:10px"><button class="btn ghost mx-btn" type="button" data-mx="prev">' + esc(t("prev")) + '</button><button class="btn gold mx-btn" type="button" data-mx="next">' + esc(t("nextB")) + "</button></div>";
  }

  function ring() {
    var total = 7, r = 92, cx = 112, filled = ui.simRound;
    var parts = "";
    for (var i = 0; i < total; i++) {
      var gap = 0.12;
      var a0 = -Math.PI / 2 + (i / total) * Math.PI * 2 + gap;
      var a1 = -Math.PI / 2 + ((i + 1) / total) * Math.PI * 2 - gap;
      var x0 = cx + r * Math.cos(a0), y0 = cx + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cx + r * Math.sin(a1);
      var col = i < filled ? "url(#mxg)" : "rgba(245,236,216,.14)";
      parts += '<path d="M ' + x0.toFixed(1) + " " + y0.toFixed(1) + " A " + r + " " + r + " 0 0 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-linecap="round" stroke-width="15"></path>';
    }
    var ang = -Math.PI / 2 + (Math.max(filled, 0.15) / total) * Math.PI * 2;
    var dx = cx + r * Math.cos(ang), dy = cx + r * Math.sin(ang);
    return '<svg width="224" height="224" viewBox="0 0 224 224" aria-hidden="true"><defs><linearGradient id="mxg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e6c77a"></stop><stop offset="1" stop-color="#c9a24a"></stop></linearGradient></defs>' +
      parts + '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="9" fill="#f0d79a" stroke="#140f09" stroke-width="3"></circle></svg>';
  }

  function screenSim() {
    return backBtn(t("backUmrah"), "list") +
      '<div><div class="eyebrow">' + esc(t("simEy")) + '</div><h1 style="margin-top:2px;font-size:30px">' + esc(t("simTitle")) + '</h1></div>' +
      '<p class="muted" style="font-size:13.5px;margin-top:-6px">' + esc(t("simLead")) + "</p>" +
      '<div class="card lit" style="display:flex;flex-direction:column;align-items:center;padding:18px 10px 14px"><div style="position:relative;width:224px;height:224px">' + ring() +
      '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><img alt="" src="manasik/ikon/simulasi.webp" width="58" height="58" decoding="async" loading="lazy" style="width:58px;height:58px"><b style="font-family:var(--font-display);font-size:62px;line-height:1;color:#f7eedb">' + n(ui.simRound) + '</b><span style="font-size:12px;color:var(--fg3);font-weight:700">' + esc(t("rounds")) + '</span></div></div><span class="mx-ct" style="margin-top:8px">' + esc(t("contoh")) + "</span></div>" +
      '<div class="card" style="padding:12px 14px;display:flex;gap:10px;align-items:center"><span aria-hidden="true">⏱</span><p style="font-size:13px;margin:0"><b>' + esc(t("step")) + " " + n(Math.min(7, ui.simRound + 1)) + " " + esc(t("roundNext")) + "</b> " + esc(t("roundHint")) + "</p></div>" +
      '<button class="btn gold mx-btn" type="button" data-mx="sim-next">' + esc(t("roundBtn")) + '</button>' +
      '<button class="btn ghost mx-btn" type="button" data-mx="sim-reset">' + esc(t("reset")) + "</button>";
  }

  function screenQuiz() {
    var q = QUIZ[S.quizIndex];
    var letters = ["a", "b", "c", "d"];
    var opts = letters.map(function (L, i) {
      var on = S.quizPick === L;
      return '<button type="button" class="mx-opt' + (on ? " sel" : "") + '" data-mx="pick" data-choice="' + L + '"><span class="l">' + "ABCD"[i] + "</span><span>" +
        esc(S.lang === "ar" ? "خيار مثال " + "أبجد"[i] : "Contoh pilihan jawaban " + "ABCD"[i]) + "</span>" +
        (on ? '<span style="margin-inline-start:auto;color:var(--gold2);font-size:20px">✓</span>' : "") + "</button>";
    }).join("");
    return backBtn(t("backUmrah"), "list") +
      '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' + esc(t("quizEy")) + '</div><h1 style="margin-top:2px;font-size:32px">' + esc(t("quizTitle")) + "</h1></div>" + icon("kuis", "l") + "</div>" +
      '<div style="display:flex;align-items:center;gap:10px"><span class="eyebrow" style="white-space:nowrap">' + esc(t("soal")) + " " + n(S.quizIndex + 1) + " " + esc(t("of")) + " " + n(QUIZ.length) + '</span><div class="mx-prog" style="flex:1"><i style="width:' + Math.round(100 * (S.quizIndex + 1) / QUIZ.length) + '%"></i></div></div>' +
      '<div class="card lit"><span class="mx-ct">' + esc(t("soalContoh")) + '</span><h2 style="font-family:var(--font-display);font-size:26px;line-height:1.15;color:#f7eedb;margin-top:8px">' + esc(S.lang === "ar" ? q.ar : q.id) + "</h2></div>" +
      opts +
      '<button class="btn gold mx-btn" type="button" data-mx="check">' + esc(t("check")) + "</button>" +
      '<p class="mx-note">' + esc(S.quizNote || t("quizNote")) + "</p>";
  }

  function donut(pct, color) {
    var c = 2 * Math.PI * 40;
    var dash = (pct / 100) * c;
    return '<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="40" fill="none" stroke="rgba(245,236,216,.14)" stroke-width="10"></circle><circle cx="48" cy="48" r="40" fill="none" stroke="' + color + '" stroke-dasharray="' + dash.toFixed(1) + " " + c.toFixed(1) + '" stroke-linecap="round" stroke-width="10" transform="rotate(-90 48 48)"></circle></svg>';
  }
  function topicRow(name, pre, post) {
    return '<div style="display:grid;grid-template-columns:64px 1fr 38px;align-items:center;gap:8px;font-size:13px;font-weight:700"><span>' + esc(name) + '</span><div style="position:relative;height:18px"><i style="position:absolute;top:0;left:0;height:7px;width:' + pre + '%;border-radius:4px;background:rgba(245,236,216,.28)"></i><i style="position:absolute;top:10px;left:0;height:7px;width:' + post + '%;border-radius:4px;background:linear-gradient(90deg,#c9a24a,#e6c77a)"></i></div><span style="text-align:end;color:var(--gold2)">' + n(post) + "%</span></div>";
  }
  function screenResult() {
    var pre = 40, post = 80;
    var idLabel = "BM-7K2Q";
    if (Core) {
      var agg = Core.aggregate(storage, "0.0.1");
      if (agg.knowledge.preMean != null) pre = Math.round(agg.knowledge.preMean * 100);
      if (agg.knowledge.postMean != null) post = Math.round(agg.knowledge.postMean * 100);
      if (agg.localId) idLabel = "BM-" + agg.localId.slice(-4).toUpperCase();
    }
    var delta = post - pre;
    return backBtn(t("backUmrah"), "list") +
      '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' + esc(t("resEy")) + '</div><h1 style="margin-top:2px;font-size:30px">' + esc(t("resTitle")) + "</h1></div>" + icon("kuis", "l") + "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="card" style="padding:14px 8px"><div class="mx-rg"><div style="position:relative;width:96px;height:96px">' + donut(pre, "#ab9b7c") + '<b style="position:absolute;inset:0;display:grid;place-items:center;font-family:var(--font-display);font-size:30px;color:#f7eedb">' + n(pre) + '%</b></div><span class="eyebrow">' + esc(t("pre")) + '</span></div></div><div class="card lit" style="padding:14px 8px;border-color:var(--gold2)"><div class="mx-rg"><div style="position:relative;width:96px;height:96px">' + donut(post, "#e6c77a") + '<b style="position:absolute;inset:0;display:grid;place-items:center;font-family:var(--font-display);font-size:30px;color:#f7eedb">' + n(post) + '%</b></div><span class="eyebrow">' + esc(t("post")) + "</span></div></div></div>" +
      '<div style="display:flex;justify-content:center"><span class="mx-chip on" style="font-size:13px;padding:6px 16px">▲ ' + esc(t("up")) + " " + n(delta) + " " + esc(t("poin")) + "</span></div>" +
      '<div class="card" style="display:flex;flex-direction:column;gap:9px;padding:14px"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:15px">' + esc(t("topics")) + '</b><span class="mx-ct">' + esc(t("contoh")) + "</span></div>" +
      topicRow(nm("ihram"), 50, 90) + topicRow(nm("thawaf"), 30, 80) + topicRow(nm("sai"), 40, 70) +
      '<div style="display:flex;gap:14px;font-size:10.5px;color:var(--fg3)"><span>▬ ' + esc(t("preLeg")) + '</span><span style="color:var(--gold2)">▬ ' + esc(t("postLeg")) + "</span></div></div>" +
      '<p class="mx-note">' + (S.lang === "ar" ? "معرّف عشوائي محلي " : "ID acak lokal ") + '<b style="color:var(--gold2)">' + esc(idLabel) + "</b> · " + esc(t("idNote")) + "</p>" +
      '<button class="btn ghost mx-btn" type="button" data-mx="export">' + esc(t("export")) + "</button>" +
      '<p class="mx-note" style="margin-top:-6px;font-size:10.5px">' + esc(t("threshold")) + "</p>" +
      '<p class="mx-live-note" aria-live="polite">' + esc(S.live) + "</p>" +
      '<button class="btn gold mx-btn" type="button" data-mx="go" data-screen="hub">' + esc(t("done")) + "</button>";
  }

  function screenElder() {
    var scale = ui.font === 1 ? 1.12 : ui.font === -1 ? 0.9 : 1;
    var knob = ui.elderly ? "right:3px" : "left:3px";
    var bg = ui.elderly ? "linear-gradient(180deg,#e6c77a,#c9a24a)" : "rgba(245,236,216,.25)";
    return '<div class="card lit" style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-color:var(--gold2)"><button type="button" data-mx="elder-toggle" style="display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;color:inherit;font:inherit;text-align:start;padding:0">' +
      icon("lansia", "s") + '<div style="flex:1"><b style="font-size:16px">' + esc(t("elderOn")) + '</b><div class="mx-fine" style="font-size:12px">' + esc(t("elderSub")) + '</div></div><span style="width:54px;height:30px;border-radius:15px;background:' + bg + ';position:relative;flex:none"><i style="position:absolute;' + knob + ';top:3px;width:24px;height:24px;border-radius:50%;background:#140f09"></i></span></button></div>' +
      '<div style="display:flex;align-items:center;gap:12px"><button class="btn ghost" style="width:56px;height:56px;padding:0;justify-content:center;font-size:26px;border-width:2px;border-color:#f5ecd8" type="button" data-mx="go" data-screen="list">←</button><span style="font-size:18px;font-weight:800">' + esc(t("umrah")) + " · " + esc(t("step")) + " " + n(3) + " " + esc(t("of")) + " " + n(4) + "</span></div>" +
      '<div class="mx-seg" style="height:8px"><i class="on" style="height:8px"></i><i class="on" style="height:8px"></i><i class="on" style="height:8px"></i><i style="height:8px"></i></div>' +
      '<h1 style="font-size:' + Math.round(52 * scale) + 'px;line-height:1">' + esc(nm("sai")) + "</h1>" +
      '<p style="font-size:' + Math.round(22 * scale) + 'px;line-height:1.5;color:#f7eedb;font-weight:600;margin:0">' + esc(t("p1")) + "</p>" +
      '<button class="btn gold mx-btn mx-big" style="justify-content:flex-start;gap:14px;padding:0 18px;font-size:22px" type="button" data-mx="audio"><img alt="" src="manasik/ikon/audio.webp" width="48" height="48" decoding="async" loading="lazy" style="width:48px;height:48px">' + esc(t("listen")) + "</button>" +
      '<div style="text-align:center;font-size:12.5px;color:var(--fg3)"><span class="mx-ct" style="margin-inline-end:8px">' + esc(t("contoh")) + "</span>" + esc(S.audioNote || t("noAuto")) + "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><button class="btn ghost mx-btn mx-big" style="border-width:3px;border-color:#f5ecd8" type="button" data-mx="go" data-screen="list">' + esc(t("back")) + '</button><button class="btn mx-btn mx-big" style="background:#f5ecd8;color:#140f09;border-color:#f5ecd8" type="button" data-mx="go" data-screen="detail">' + esc(t("forward")) + "</button></div>" +
      '<div style="display:flex;align-items:center;gap:12px;font-size:16px;font-weight:700"><span style="flex:1">' + esc(t("size")) + '</span><button type="button" class="mx-opt" style="width:56px;height:56px;padding:0;justify-content:center;font-family:var(--font-display);font-size:22px" data-mx="font" data-d="-1">A−</button><button type="button" class="mx-opt" style="width:56px;height:56px;padding:0;justify-content:center;font-family:var(--font-display);font-size:30px" data-mx="font" data-d="1">A+</button></div>';
  }

  function render() {
    var sec = mount();
    var root = sec.querySelector(".stack");
    S.lang = S.lang === "ar" ? "ar" : "id";
    sec.lang = S.lang === "ar" ? "ar" : "id";
    sec.dir = S.lang === "ar" ? "rtl" : "ltr";
    sec.classList.toggle("mx-elder", !!ui.elderly);
    var html = screenHub();
    if (S.screen === "list") html = screenList();
    else if (S.screen === "detail") html = screenDetail();
    else if (S.screen === "sim") html = screenSim();
    else if (S.screen === "quiz") html = screenQuiz();
    else if (S.screen === "result") html = screenResult();
    else if (S.screen === "elder") html = screenElder();
    root.innerHTML = html;
  }

  function markCurrentDone() {
    var id = steps()[S.step];
    var list = doneList();
    if (id && list.indexOf(id) < 0) list.push(id);
    writeUi(ui);
  }

  function onClick(b) {
    var act = b.getAttribute("data-mx");
    if (act === "go") {
      var screen = b.getAttribute("data-screen");
      if (screen === "beranda") { if (window.go) window.go("beranda"); return; }
      if (screen === "list") S.track = S.track || "umrah";
      if (screen === "detail") S.step = currentIndex();
      S.screen = screen;
      S.audioNote = "";
      render();
      return;
    }
    if (act === "track") {
      S.track = b.getAttribute("data-track") === "haji" ? "haji" : "umrah";
      S.step = currentIndex();
      S.screen = "list";
      render();
      return;
    }
    if (act === "travel") {
      if (window.go) window.go("umrah");
      return;
    }
    if (act === "step") {
      S.step = +b.getAttribute("data-i") || 0;
      S.screen = ui.elderly ? "elder" : "detail";
      S.audioOn = false;
      S.audioNote = "";
      render();
      return;
    }
    if (act === "audio") {
      S.audioOn = !S.audioOn;
      S.audioNote = t("audioMissing");
      render();
      return;
    }
    if (act === "prev") {
      if (S.step > 0) S.step -= 1;
      S.audioOn = false;
      render();
      return;
    }
    if (act === "next") {
      markCurrentDone();
      if (S.step < steps().length - 1) S.step += 1;
      else S.screen = "result";
      S.audioOn = false;
      render();
      return;
    }
    if (act === "sim-next") {
      ui.simRound = Math.min(7, ui.simRound + 1);
      writeUi(ui);
      render();
      return;
    }
    if (act === "sim-reset") {
      ui.simRound = 0;
      writeUi(ui);
      render();
      return;
    }
    if (act === "pick") {
      S.quizPick = b.getAttribute("data-choice") || "a";
      render();
      return;
    }
    if (act === "check") {
      S.quizNote = t("quizSaved");
      if (Core) Core.savePractice(storage, "quiz", S.quizPick === "b" ? 1 : 0, 1);
      if (S.quizIndex < QUIZ.length - 1) S.quizIndex += 1;
      else S.screen = "result";
      render();
      return;
    }
    if (act === "elder" || act === "elder-toggle") {
      ui.elderly = act === "elder" ? true : !ui.elderly;
      writeUi(ui);
      S.track = "umrah";
      S.step = 2;
      S.screen = ui.elderly ? "elder" : "detail";
      render();
      return;
    }
    if (act === "font") {
      ui.font = Math.max(-1, Math.min(1, ui.font + (+b.getAttribute("data-d") || 0)));
      writeUi(ui);
      render();
      return;
    }
    if (act === "export") {
      if (!Core) return;
      var agg = Core.aggregate(storage, "0.0.1");
      var text = JSON.stringify(agg, null, 2);
      try {
        var blob = new Blob([text], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "best-muslim-manasik-agregat.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        S.live = Core.qrPayload(agg).slice(0, 48);
      } catch (e) { S.live = t("threshold"); }
      render();
    }
  }

  window.BmRafiqManasik = { open: open, version: "0.1.0", readUi: readUi };
  hookGo();
  S.lang = appLang();
  mount();
  open("hub");
  document.addEventListener("rk:lang", function () { S.lang = appLang(); if (document.getElementById("page-manasik") && document.getElementById("page-manasik").classList.contains("on")) render(); });
  if (Core && Core.PACK_PATH) {
    fetch(Core.PACK_PATH).then(function (r) { return r.json(); }).then(function (pack) {
      if (!Core.validatePack(pack).ok) return null;
      return Core.verifyChecksum(pack);
    }).catch(function () { return null; });
  }
})();
