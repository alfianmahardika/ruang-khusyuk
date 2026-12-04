/*! Best Muslim Manasik — screens. Loaded only when the hub is opened.
 *  On-device only: no account, no upload, no Web Speech, no cloud audio.
 *  Copy on screen is placeholder contoh. The scored pack stays the local JSON. */
(function () {
  "use strict";

  var Core = window.RafiqManasikCore;
  if (!Core) return;

  var BRAND = { id: "Best Muslim Manasik", ar: "مناسك بست مسلم" };
  var ARD = "٠١٢٣٤٥٦٧٨٩";

  var COPY = {
    id: {
      backHome: "Beranda",
      backHub: "Haji dan Umrah",
      backUmrah: "Manasik Umrah",
      backHaji: "Manasik Haji",
      hubEy: "Rukun 5 · Haji dan Umrah",
      hubTitle: "Haji dan Umrah",
      hubLead: "Pelajari manasik langkah demi langkah, atau bandingkan paket travel berizin.",
      brandFine: "Tanpa internet · data tetap di HP",
      contoh: "contoh",
      hajiTitle: "Manasik Haji",
      hajiSub: "7 langkah, dari ihram sampai tahallul",
      umrahTitle: "Manasik Umrah",
      umrahSub: "4 langkah, panduan ringkas",
      sim: "Simulasi",
      quiz: "Kuis",
      elder: "Mode lansia",
      have: "Sudah ada",
      travel: "Paket travel",
      travelSub: "Bandingkan paket umrah dan haji khusus berizin Kemenag",
      umrahEy: "Manasik · Umrah",
      hajiEy: "Manasik · Haji",
      umrahLead: "Ketuk langkah untuk membuka panduan. Kemajuan tersimpan di HP ini.",
      hajiLead: "7 langkah. Kemajuan tersimpan di HP ini.",
      doneOf: "dari",
      doneTail: "langkah selesai",
      stepWord: "Langkah",
      lanjut: "Lanjut",
      mulai: "Mulai dari",
      lanjutKe: "Lanjut ke",
      tinjau: "Tinjau dari awal",
      noteList: "Judul dan urutan bersifat contoh. Isi resmi menyusul setelah izin konten tersedia.",
      noteListShort: "Judul dan urutan bersifat contoh. Isi resmi menyusul.",
      of: "dari",
      audioManual: "Putar manual · 1×",
      audioTime: "0:00 / 1:30",
      audioHint: "Audio tidak diputar otomatis. Ketuk tombol emas untuk mendengarkan.",
      audioMissing: "Berkas audio contoh belum disertakan. Tidak ada yang diputar. Referensi lokal:",
      summary: "Ringkasan langkah",
      p1: "Contoh poin pertama: penjelasan singkat tentang apa yang dikerjakan pada langkah ini.",
      p2: "Contoh poin kedua: hal yang perlu disiapkan sebelum memulai.",
      p3: "Contoh poin ketiga: pengingat sebelum lanjut ke langkah berikutnya.",
      prev: "Sebelumnya",
      next: "Berikutnya",
      simEy: "Simulasi · berjalan offline",
      simTitle: "Hitung putaran Thawaf",
      simLead: "Latihan di rumah. Tidak menggantikan bimbingan pembimbing.",
      laps: "dari 7 putaran",
      nextLap: "berikutnya.",
      nextLapLead: "Contoh arahan singkat akan tampil di sini.",
      lapBtn: "Putaran berikutnya",
      reset: "Ulangi dari awal",
      simDone: "Tujuh putaran contoh selesai. Latihan tetap di HP ini.",
      quizEy: "Kuis · Umrah",
      quizTitle: "Uji pemahaman",
      soal: "Soal",
      soalBadge: "soal contoh",
      check: "Periksa jawaban",
      quizNote: "Tanpa skor publik. Hasil hanya tersimpan di HP ini.",
      quizSaved: "Pilihan contoh tersimpan di HP ini. Bukan penilaian ibadah.",
      qPrompt: "Contoh pertanyaan: bagian manakah yang dikerjakan lebih dulu?",
      qA: "Contoh pilihan jawaban A",
      qB: "Contoh pilihan jawaban B",
      qC: "Contoh pilihan jawaban C",
      qD: "Contoh pilihan jawaban D",
      resEy: "Hasil · Umrah · contoh data",
      resTitle: "Hasil pemahaman",
      pre: "Pra-tes",
      post: "Pasca-tes",
      up: "Naik",
      poin: "poin",
      flat: "Sama",
      down: "Turun",
      topics: "Per topik",
      preLeg: "Pra-tes",
      postLeg: "Pasca-tes",
      idNote: "hanya di HP ini. Tanpa nama atau data pribadi.",
      idLead: "ID acak lokal",
      export: "Ekspor ringkasan anonim",
      exportFine: "Ringkasan kelompok baru dapat dibagikan bila pesertanya minimal 10.",
      done: "Selesai",
      tesPre: "Tes awal",
      tesPost: "Tes akhir",
      elderOn: "Mode lansia aktif",
      elderSub: "Huruf besar · tombol besar",
      listen: "Dengarkan",
      noAuto: "Tidak diputar otomatis",
      back: "Kembali",
      lanjutPlain: "Lanjut",
      font: "Ukuran huruf",
      langId: "Indonesia",
      langAr: "العربية",
      wipe: "Hapus data di HP ini",
      wipeAsk: "Hapus skor dan ID lokal modul ini?",
      wipeYes: "Ya, hapus",
      wipeNo: "Batal",
      wiped: "Data modul di HP ini sudah dihapus.",
      external: "Buka aplikasi resmi (nonaktif)",
      loading: "Memuat paket lokal…",
      badPack: "Paket lokal tidak lolos pemeriksaan. Latihan berangka tidak ditampilkan.",
      locked: "Sudah terkirim. Tahap ini terkunci.",
      preBlocked: "Tes awal tidak dibuka lagi setelah tes akhir.",
      needConf: "Pilih keyakinan 1 sampai 5, lalu kirim.",
      conf: "Keyakinan",
      send: "Kirim",
      score: "Skor latihan",
      aid: "Ini alat bantu latihan, bukan penentu sahnya ibadah.",
      repeat: "Ulangi",
      repeatMsg: "Ulangi pelan. Tidak ada rekaman, dan tidak ada yang diunggah.",
      asrTry: "Coba antarmuka koreksi",
      asrStub: "Antarmuka koreksi di perangkat belum diimplementasikan.",
      asrHidden: "Koreksi suara tidak aktif.",
      downloaded: "Berkas disiapkan di perangkat ini.",
      qr: "Muatan kode QR",
      threshold: "Angka satu perangkat ini belum cukup untuk laporan kelompok (batas 10).",
      home: "Ke Beranda"
    },
    ar: {
      backHome: "الرئيسية",
      backHub: "حج وعمرة",
      backUmrah: "مناسك العمرة",
      backHaji: "مناسك الحج",
      hubEy: "الركن ٥ · الحج والعمرة",
      hubTitle: "الحج والعمرة",
      hubLead: "تعلّم المناسك خطوة بخطوة، أو قارن باقات السفر المرخّصة.",
      brandFine: "دون إنترنت · البيانات تبقى في الهاتف",
      contoh: "مثال",
      hajiTitle: "مناسك الحج",
      hajiSub: "٧ خطوات، من الإحرام إلى التحلل",
      umrahTitle: "مناسك العمرة",
      umrahSub: "٤ خطوات، دليل مختصر",
      sim: "محاكاة",
      quiz: "اختبار",
      elder: "وضع كبار السن",
      have: "موجود",
      travel: "باقات السفر",
      travelSub: "قارن باقات العمرة والحج الخاص المرخّصة",
      umrahEy: "مناسك · العمرة",
      hajiEy: "مناسك · الحج",
      umrahLead: "المس الخطوة لفتح الدليل. يُحفظ تقدّمك على هذا الهاتف فقط.",
      hajiLead: "٧ خطوات. يُحفظ تقدّمك على هذا الهاتف فقط.",
      doneOf: "من",
      doneTail: "خطوات مكتملة",
      stepWord: "الخطوة",
      lanjut: "تابع",
      mulai: "ابدأ من",
      lanjutKe: "تابع إلى",
      tinjau: "راجع من البداية",
      noteList: "العناوين والترتيب للتجربة فقط. المحتوى الرسمي لاحقًا بعد توفر الإذن.",
      noteListShort: "العناوين والترتيب للتجربة فقط. المحتوى الرسمي لاحقًا.",
      of: "من",
      audioManual: "تشغيل يدوي · ١×",
      audioTime: "٠:٠٠ / ١:٣٠",
      audioHint: "لا يُشغَّل الصوت تلقائيًا. المس الزر الذهبي للاستماع.",
      audioMissing: "ملف الصوت التجريبي غير مرفق. لا شيء يُشغَّل. المرجع المحلي:",
      summary: "ملخص الخطوة",
      p1: "مثال: النقطة الأولى شرح قصير لما يُعمل في هذه الخطوة.",
      p2: "مثال: النقطة الثانية ما يُجهَّز قبل البدء.",
      p3: "مثال: النقطة الثالثة تذكير قبل الخطوة التالية.",
      prev: "السابق",
      next: "التالي",
      simEy: "محاكاة · تعمل دون اتصال",
      simTitle: "عدّ أشواط الطواف",
      simLead: "تدريب في البيت. لا يغني عن مرشد.",
      laps: "من ٧ أشواط",
      nextLap: "التالي.",
      nextLapLead: "مثال توجيه قصير يظهر هنا.",
      lapBtn: "الشوط التالي",
      reset: "أعد من البداية",
      simDone: "اكتملت سبعة أشواط تجريبية. التدريب يبقى في هذا الهاتف.",
      quizEy: "اختبار · العمرة",
      quizTitle: "اختبر الفهم",
      soal: "سؤال",
      soalBadge: "سؤال تجريبي",
      check: "راجع الإجابة",
      quizNote: "بلا درجة عامة. النتيجة تُحفظ في هذا الهاتف فقط.",
      quizSaved: "حُفظ الاختيار التجريبي في هذا الهاتف. ليس حكمًا على العبادة.",
      qPrompt: "سؤال تجريبي: أي جزء يُقدَّم في هذا المثال؟",
      qA: "خيار تجريبي أ",
      qB: "خيار تجريبي ب",
      qC: "خيار تجريبي ج",
      qD: "خيار تجريبي د",
      resEy: "النتيجة · العمرة · بيانات تجريبية",
      resTitle: "نتيجة الفهم",
      pre: "قبل",
      post: "بعد",
      up: "ارتفع",
      poin: "نقطة",
      flat: "ثابت",
      down: "انخفض",
      topics: "حسب الموضوع",
      preLeg: "قبل",
      postLeg: "بعد",
      idNote: "على هذا الهاتف فقط. بلا اسم أو بيانات شخصية.",
      idLead: "معرّف عشوائي محلي",
      export: "تصدير ملخص بلا اسم",
      exportFine: "ملخص المجموعة يُشارك فقط إذا بلغ المشاركون ١٠.",
      done: "تم",
      tesPre: "اختبار قبلي",
      tesPost: "اختبار بعدي",
      elderOn: "وضع كبار السن يعمل",
      elderSub: "حرف كبير · زر كبير",
      listen: "استمع",
      noAuto: "لا تشغيل تلقائي",
      back: "رجوع",
      lanjutPlain: "تابع",
      font: "حجم الحرف",
      langId: "Indonesia",
      langAr: "العربية",
      wipe: "احذف البيانات على هذا الجهاز",
      wipeAsk: "حذف الدرجات والمعرّف المحلي لهذه الوحدة؟",
      wipeYes: "نعم، احذف",
      wipeNo: "إلغاء",
      wiped: "حُذفت بيانات الوحدة على هذا الجهاز.",
      external: "فتح التطبيق الرسمي (معطّل)",
      loading: "جارٍ قراءة الحزمة المحلية…",
      badPack: "الحزمة المحلية لم تجتز الفحص. لن يُعرض التدريب الرقمي.",
      locked: "أُرسل من قبل. هذه المرحلة مقفلة.",
      preBlocked: "لا يُفتح الاختبار القبلي بعد الاختبار البعدي.",
      needConf: "اختر الثقة من ١ إلى ٥ ثم أرسل.",
      conf: "الثقة",
      send: "إرسال",
      score: "درجة التدريب",
      aid: "هذه مساعدة تدريبية، وليست حكمًا على صحة العبادة.",
      repeat: "أعد",
      repeatMsg: "أعد بهدوء. لا تسجيل، ولا شيء يُرفع.",
      asrTry: "جرّب واجهة التصحيح",
      asrStub: "واجهة التصحيح على الجهاز غير مُنفَّذة.",
      asrHidden: "تصحيح الصوت غير مفعّل.",
      downloaded: "جُهّز الملف على هذا الجهاز.",
      qr: "حمولة رمز QR",
      threshold: "جهاز واحد لا يكفي لتقرير مجموعة (الحد ١٠).",
      home: "إلى الرئيسية"
    }
  };

  var TRACKS = {
    umrah: [
      { id: "ihram", idT: "Ihram", arT: "الإحرام" },
      { id: "thawaf", idT: "Thawaf", arT: "الطواف" },
      { id: "sai", idT: "Sa'i", arT: "السعي" },
      { id: "tahallul", idT: "Tahallul", arT: "التحلل" }
    ],
    haji: [
      { id: "ihram", idT: "Ihram", arT: "الإحرام" },
      { id: "arafah", idT: "Wukuf Arafah", arT: "الوقوف بعرفة" },
      { id: "muzdalifah", idT: "Mabit Muzdalifah", arT: "المبيت بمزدلفة" },
      { id: "jumrah", idT: "Lempar Jumrah", arT: "رمي الجمرات" },
      { id: "ifadhah", idT: "Thawaf Ifadhah", arT: "طواف الإفاضة" },
      { id: "sai", idT: "Sa'i", arT: "السعي" },
      { id: "tahallul", idT: "Tahallul", arT: "التحلل" }
    ]
  };

  var TOPICS = [
    { id: "Ihram", ar: "الإحرام", pre: 50, post: 90 },
    { id: "Thawaf", ar: "الطواف", pre: 30, post: 80 },
    { id: "Sa'i", ar: "السعي", pre: 40, post: 70 }
  ];

  var QUIZ = [
    { id: "q1", answer: "b" },
    { id: "q2", answer: "b" },
    { id: "q3", answer: "b" },
    { id: "q4", answer: "b" },
    { id: "q5", answer: "b" }
  ];

  var AUDIO = {
    ihram: "manasik/audio/placeholder-ihram.mp3",
    thawaf: "manasik/audio/placeholder-tawaf.mp3",
    sai: "manasik/audio/placeholder-sai.mp3",
    tahallul: "manasik/audio/placeholder-tahallul.mp3",
    arafah: "manasik/audio/placeholder-arafah.mp3",
    muzdalifah: "manasik/audio/placeholder-muzdalifah.mp3",
    jumrah: "manasik/audio/placeholder-jumrah.mp3",
    ifadhah: "manasik/audio/placeholder-ifadhah.mp3"
  };

  var storage = {
    getItem: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    setItem: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    removeItem: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  var S = blank();
  var lastAction = 0;
  var booted = false;
  var prevDir = null;

  function blank() {
    return {
      screen: "hub",
      pack: null,
      packError: "",
      lang: "id",
      elderly: false,
      zoom: 0,
      track: "umrah",
      umrahAt: 1,
      umrahDone: 1,
      hajiAt: 0,
      hajiDone: 0,
      audioNote: "",
      showRepeat: false,
      asrNote: "",
      reciteNote: "",
      simLap: 3,
      quizAt: 1,
      quizPicks: { q2: "b" },
      quizChecked: false,
      assessPhase: "pre",
      assessOrder: [],
      assessAt: 0,
      assessPicks: {},
      confidence: 0,
      assessMsg: "",
      wipeArm: false,
      exportText: "",
      qr: "",
      live: "",
      seeded: true
    };
  }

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
    var pack = COPY[S.lang] || COPY.id;
    return pack[key] || COPY.id[key] || key;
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

  function digits(n) {
    var s = String(n);
    if (S.lang !== "ar") return s;
    return s.replace(/\d/g, function (d) { return ARD[d]; });
  }

  function brand() { return S.lang === "ar" ? BRAND.ar : BRAND.id; }

  function stepTitle(st) { return S.lang === "ar" ? st.arT : st.idT; }

  function icon(name, cls) {
    var w = cls === "s" ? 36 : cls === "l" ? 58 : 46;
    return '<span class="mx-i ' + (cls || "") + '"><img src="manasik/ikon/' + name + '.webp" alt="" width="' + w + '" height="' + w + '" loading="lazy" decoding="async"></span>';
  }

  function backArrow() { return S.lang === "ar" ? "→" : "←"; }
  function fwdArrow() { return S.lang === "ar" ? "←" : "→"; }

  function backBtn(label) {
    var text = S.lang === "ar" ? esc(label) + " " + backArrow() : backArrow() + " " + esc(label);
    return '<div class="row v2-sb"><button class="btn sm ghost mx-back" type="button" data-rm="back">' + text + "</button></div>";
  }

  function readProg() {
    try {
      var raw = storage.getItem(Core.KEYS.progress);
      if (!raw) return null;
      var o = JSON.parse(raw);
      return o && typeof o === "object" ? o : null;
    } catch (e) {
      return null;
    }
  }

  function writeProg() {
    var o = {
      umrahAt: S.umrahAt,
      umrahDone: S.umrahDone,
      hajiAt: S.hajiAt,
      hajiDone: S.hajiDone,
      simLap: S.simLap,
      quizAt: S.quizAt,
      quizPicks: S.quizPicks,
      zoom: S.zoom
    };
    storage.setItem(Core.KEYS.progress, JSON.stringify(o));
    S.seeded = false;
  }

  function syncFromStore() {
    S.lang = Core.pickLang(storage, appLang());
    S.elderly = Core.elderlyOn(storage);
    var p = readProg();
    if (!p) return;
    S.seeded = false;
    if (Number.isInteger(p.umrahAt)) S.umrahAt = clamp(p.umrahAt, 0, 3);
    if (Number.isInteger(p.umrahDone)) S.umrahDone = clamp(p.umrahDone, 0, 4);
    if (Number.isInteger(p.hajiAt)) S.hajiAt = clamp(p.hajiAt, 0, 6);
    if (Number.isInteger(p.hajiDone)) S.hajiDone = clamp(p.hajiDone, 0, 7);
    if (Number.isInteger(p.simLap)) S.simLap = clamp(p.simLap, 0, 7);
    if (Number.isInteger(p.quizAt)) S.quizAt = clamp(p.quizAt, 0, QUIZ.length - 1);
    if (p.quizPicks && typeof p.quizPicks === "object") S.quizPicks = p.quizPicks;
    if (Number.isInteger(p.zoom)) S.zoom = clamp(p.zoom, -1, 2);
  }

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function guarded() {
    var now = Date.now();
    if (now - lastAction < 280) return true;
    lastAction = now;
    return false;
  }

  function mount() {
    var sec = document.getElementById("page-manasik");
    if (!sec) {
      sec = document.createElement("section");
      sec.id = "page-manasik";
      sec.className = "page";
      sec.setAttribute("aria-label", BRAND.id);
      var host = document.getElementById("view") || document.body;
      host.appendChild(sec);
    }
    if (!sec.querySelector(".stack")) sec.innerHTML = '<div class="stack"></div>';
    if (!sec._bmBound) {
      sec._bmBound = 1;
      sec.addEventListener("click", function (e) {
        if (e.target.closest("[data-go]")) return;
        var btn = e.target.closest("[data-rm]");
        if (!btn || !sec.contains(btn)) return;
        onClick(btn);
      });
    }
    return sec;
  }

  function applyDir(on) {
    var sec = document.getElementById("page-manasik");
    var rtl = !!(on && S.lang === "ar");
    if (sec) {
      sec.lang = S.lang === "ar" ? "ar" : "id";
      sec.dir = S.lang === "ar" ? "rtl" : "ltr";
    }
    var app = document.getElementById("app");
    if (rtl) {
      if (!prevDir) {
        prevDir = {
          html: document.documentElement.dir || "",
          app: app ? (app.dir || "") : ""
        };
      }
      document.documentElement.dir = "rtl";
      if (app) app.dir = "rtl";
      return;
    }
    if (!prevDir) return;
    document.documentElement.dir = prevDir.html;
    if (app) app.dir = prevDir.app;
    prevDir = null;
  }

  function restoreDir() { applyDir(false); }

  function open(screen) {
    var sec = mount();
    document.querySelectorAll(".page").forEach(function (p) {
      p.classList.toggle("on", p.id === "page-manasik");
    });
    document.querySelectorAll("#nav button").forEach(function (b) { b.classList.remove("on"); });
    var view = document.getElementById("view");
    if (view) view.scrollTop = 0;
    try { history.replaceState(history.state, "", "#manasik"); } catch (e) {}
    if (!booted) {
      booted = true;
      syncFromStore();
      loadPack();
    }
    if (screen) S.screen = screen;
    render();
  }

  function hookGo() {
    if (!window.go || window.go._bmm) return;
    var prev = window.go;
    function wrapped(p) {
      if (p === "manasik") { open(S.screen || "hub"); return; }
      restoreDir();
      return prev.apply(this, arguments);
    }
    wrapped._bmm = 1;
    wrapped._rafiq = 1;
    window.go = wrapped;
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
        render();
      });
    }).catch(function () {
      S.pack = null;
      S.packError = "bad";
      render();
    });
  }

  function cur(track) {
    if (track === "haji") return { at: S.hajiAt, done: S.hajiDone, steps: TRACKS.haji };
    return { at: S.umrahAt, done: S.umrahDone, steps: TRACKS.umrah };
  }

  function setCur(track, at, done) {
    if (track === "haji") { S.hajiAt = at; if (done != null) S.hajiDone = done; }
    else { S.umrahAt = at; if (done != null) S.umrahDone = done; }
    var st = cur(track).steps[at];
    if (st) Core.setStep(storage, st.id);
    writeProg();
  }

  function travelRow() {
    return '<button type="button" class="mx-row plain" data-go="umrah">' + icon("travel", "l") +
      "<span><b>" + esc(t("travel")) + "</b><small>" + esc(t("travelSub")) + "</small></span><span class=\"go\">" +
      (S.lang === "ar" ? "‹" : "›") + "</span></button>";
  }

  function screenHubFull() {
    var chips = '<div class="mx-chips" role="group">' +
      '<button type="button" class="mx-chip' + (S.lang === "id" ? " on" : "") + '" data-rm="lang" data-lang="id">' + esc(t("langId")) + "</button>" +
      '<button type="button" class="mx-chip' + (S.lang === "ar" ? " on" : "") + '" data-rm="lang" data-lang="ar">' + esc(t("langAr")) + "</button></div>";
    var wipe = S.wipeArm
      ? '<p class="mx-note">' + esc(t("wipeAsk")) + '</p><div class="mx-split even"><button type="button" class="btn ghost mx-btn" data-rm="wipe-no">' + esc(t("wipeNo")) + '</button><button type="button" class="btn ghost mx-btn" data-rm="wipe-yes">' + esc(t("wipeYes")) + "</button></div>"
      : '<button type="button" class="btn sm ghost" data-rm="wipe">' + esc(t("wipe")) + "</button>";
    var go = S.lang === "ar" ? "‹" : "›";
    return backBtn(t("backHome")) +
      "<div><div class=\"eyebrow\">" + esc(t("hubEy")) + "</div><h1" + (S.lang === "ar" ? ' class="mx-ar"' : "") + ">" + esc(t("hubTitle")) + "</h1>" +
      '<p class="muted" style="margin-top:6px;font-size:14px">' + esc(t("hubLead")) + "</p></div>" +
      '<div class="mx-sec">' + icon("manasik", "s") + "<div><div class=\"eyebrow\">" + esc(brand()) + "</div><div class=\"mx-fine\">" + esc(t("brandFine")) + "</div></div><span class=\"mx-ct\" style=\"margin-inline-start:auto\">" + esc(t("contoh")) + "</span></div>" +
      '<button type="button" class="mx-row" data-rm="goto" data-screen="haji">' + icon("haji", "l") + "<span><b>" + esc(t("hajiTitle")) + "</b><small>" + esc(t("hajiSub")) + "</small></span><span class=\"go\">" + go + "</span></button>" +
      '<button type="button" class="mx-row" data-rm="goto" data-screen="umrah">' + icon("umrah", "l") + "<span><b>" + esc(t("umrahTitle")) + "</b><small>" + esc(t("umrahSub")) + "</small></span><span class=\"go\">" + go + "</span></button>" +
      '<div class="mx-tools">' +
      '<button type="button" class="mx-tool" data-rm="goto" data-screen="sim">' + icon("simulasi", "s") + esc(t("sim")) + "</button>" +
      '<button type="button" class="mx-tool" data-rm="goto" data-screen="quiz">' + icon("kuis", "s") + esc(t("quiz")) + "</button>" +
      '<button type="button" class="mx-tool" data-rm="elderly" data-open="1">' + icon("lansia", "s") + esc(t("elder")) + "</button></div>" +
      '<div class="mx-sec"><div class="eyebrow">' + esc(t("have")) + "</div></div>" +
      travelRow() +
      '<div class="mx-foot">' + chips + wipe +
      '<button type="button" class="btn ghost" data-rm="external" disabled aria-disabled="true">' + esc(t("external")) + "</button></div>" +
      '<p class="mx-live" aria-live="polite">' + esc(S.live) + "</p>";
  }

  function stepsHtml(track) {
    var info = cur(track);
    var go = S.lang === "ar" ? "‹" : "›";
    return info.steps.map(function (st, i) {
      var cls = i < info.done ? "done" : (i === info.at ? "cur" : "");
      var num = i < info.done ? "✓" : digits(i + 1);
      var right = i === info.at
        ? '<span class="tag">' + esc(t("lanjut")) + "</span>"
        : '<span class="go">' + go + "</span>";
      var titleCls = S.lang === "ar" ? ' class="mx-ar" style="font-size:24px;line-height:1.4"' : "";
      return '<button type="button" class="mx-step ' + cls + '" data-rm="step" data-track="' + track + '" data-i="' + i + '"><span class="n">' + num + '</span><span><h3' + titleCls + ">" + esc(stepTitle(st)) + "</h3><small>" + esc(t("stepWord")) + " " + digits(i + 1) + "</small></span>" + right + "</button>";
    }).join("");
  }

  function primaryLabel(track) {
    var info = cur(track);
    if (info.done <= 0) return t("mulai") + " " + stepTitle(info.steps[0]) + " " + fwdArrow();
    if (info.done >= info.steps.length) return t("tinjau");
    return t("lanjutKe") + " " + stepTitle(info.steps[info.done]) + " " + fwdArrow();
  }

  function screenList(track) {
    var info = cur(track);
    var isHaji = track === "haji";
    var head = isHaji
      ? '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' + esc(t("hajiEy")) + "</div><h1" + (S.lang === "ar" ? ' class="mx-ar"' : "") + ">" + esc(t("hajiTitle")) + '</h1><p class="muted" style="font-size:13px;margin-top:2px">' + esc(t("hajiLead")) + "</p></div>" + icon("haji", "l") + "</div>"
      : "<div><div class=\"eyebrow\">" + esc(t("umrahEy")) + "</div><h1" + (S.lang === "ar" ? ' class="mx-ar"' : "") + ">" + esc(t("umrahTitle")) + "</h1><p class=\"muted\" style=\"margin-top:6px;font-size:14px\">" + esc(t("umrahLead")) + "</p></div>" +
        '<div class="card lit" style="display:flex;align-items:center;gap:14px">' + icon("umrah", "l") + '<div style="flex:1"><b style="font-size:15px">' + esc(digits(info.done) + " " + t("doneOf") + " " + digits(info.steps.length) + " " + t("doneTail")) + '</b><div class="mx-prog" style="margin-top:9px"><i style="width:' + Math.round(100 * info.done / info.steps.length) + '%"></i></div></div></div>';
    var note = isHaji ? t("noteListShort") : t("noteList");
    return backBtn(t("backHub")) + head +
      '<div class="' + (isHaji ? "mx-haji" : "") + '" style="display:flex;flex-direction:column;gap:8px">' + stepsHtml(track) + "</div>" +
      '<button type="button" class="btn gold mx-btn" data-rm="resume" data-track="' + track + '">' + esc(primaryLabel(track)) + "</button>" +
      '<p class="mx-note">' + esc(note) + "</p>";
  }

  function wave(n) {
    var html = '<div class="mx-wv" aria-hidden="true">';
    for (var i = 0; i < n; i++) {
      var h = 6 + Math.round(22 * Math.abs(Math.sin(i * 0.55) * 0.6 + ((i * 17) % 10) / 20));
      html += '<i style="height:' + h + 'px"></i>';
    }
    return html + "</div>";
  }

  function screenDetail() {
    if (S.elderly) return screenElder();
    var info = cur(S.track);
    var st = info.steps[info.at] || info.steps[0];
    var n = info.steps.length;
    var segs = "";
    for (var i = 0; i < n; i++) segs += '<i class="' + (i <= info.at ? "on" : "") + '"></i>';
    var ey = (S.track === "haji" ? t("hajiTitle") : t("umrahTitle")) + " · " + t("stepWord") + " " + digits(info.at + 1) + " " + t("of") + " " + digits(n);
    var audio = S.audioNote
      ? '<p class="mx-note" style="text-align:start">' + esc(S.audioNote) + "</p>" +
        (S.reciteNote ? '<p class="mx-note">' + esc(S.reciteNote) + "</p>" : "") +
        '<button type="button" class="btn ghost mx-btn" data-rm="repeat">' + esc(t("repeat")) + "</button>" +
        asrBlock()
      : '<p class="mx-note" style="text-align:start;margin-top:-4px">' + esc(t("audioHint")) + "</p>";
    return backBtn(S.track === "haji" ? t("backHaji") : t("backUmrah")) +
      '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' + esc(ey) + "</div><h1 style=\"margin-top:2px;font-size:38px\"" + (S.lang === "ar" ? ' class="mx-ar"' : "") + ">" + esc(stepTitle(st)) + '</h1></div><span class="mx-ct">' + esc(t("contoh")) + "</span></div>" +
      '<div class="mx-seg">' + segs + "</div>" +
      '<div class="card lit" style="display:flex;align-items:center;gap:14px;padding:14px"><button type="button" class="mx-play" data-rm="audio" data-id="' + esc(st.id) + '" aria-label="' + esc(t("listen")) + '"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="#1a1208"/></svg></button><div style="flex:1;min-width:0">' + wave(30) + '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--fg3);margin-top:3px"><span>' + esc(t("audioTime")) + "</span><span>" + esc(t("audioManual")) + "</span></div></div>" + icon("audio", "s") + "</div>" +
      audio +
      '<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><div style="display:flex;align-items:center;gap:10px">' + icon("materi", "s") + '<h2 style="font-size:22px;color:#f7eedb">' + esc(t("summary")) + '</h2></div><span class="mx-ct">' + esc(t("contoh")) + "</span></div>" +
      '<div class="mx-pt"><b>1</b><span>' + esc(t("p1")) + "</span></div>" +
      '<div class="mx-pt"><b>2</b><span>' + esc(t("p2")) + "</span></div>" +
      '<div class="mx-pt"><b>3</b><span>' + esc(t("p3")) + "</span></div></div>" +
      '<div class="mx-split"><button type="button" class="btn ghost mx-btn" data-rm="step-prev">' + backArrow() + " " + esc(t("prev")) + '</button><button type="button" class="btn gold mx-btn" data-rm="step-next">' + esc(t("next")) + " " + fwdArrow() + "</button></div>";
  }

  function asrBlock() {
    var flags = Core.readFlags(storage);
    if (!flags.asr) return '<p class="mx-note">' + esc(t("asrHidden")) + "</p>";
    return '<button type="button" class="btn ghost mx-btn" data-rm="asr">' + esc(t("asrTry")) + "</button><p class=\"mx-note\">" + esc(S.asrNote || t("asrStub")) + "</p>";
  }

  function screenElder() {
    var info = cur("umrah");
    if (S.track === "haji") info = cur("haji");
    var st = info.steps[info.at] || info.steps[0];
    var n = info.steps.length;
    var segs = "";
    for (var i = 0; i < n; i++) segs += '<i class="' + (i <= info.at ? "on" : "") + '" style="height:8px"></i>';
    var label = (S.track === "haji" ? t("hajiTitle") : t("umrahTitle")) + " · " + t("stepWord") + " " + digits(info.at + 1) + " " + t("of") + " " + digits(n);
    return '<div class="card lit" style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-color:var(--gold2)">' + icon("lansia", "s") +
      '<div style="flex:1"><b style="font-size:16px">' + esc(t("elderOn")) + '</b><div class="mx-fine" style="font-size:12px">' + esc(t("elderSub")) + "</div></div>" +
      '<button type="button" class="mx-switch on" data-rm="elderly" aria-pressed="true" aria-label="' + esc(t("elder")) + '"><i></i></button></div>' +
      '<div style="display:flex;align-items:center;gap:12px"><button class="btn ghost" type="button" data-rm="back" style="width:56px;height:56px;padding:0;justify-content:center;font-size:26px;border-width:2px;border-color:#f5ecd8">' + backArrow() + '</button><span style="font-size:18px;font-weight:800">' + esc(label) + "</span></div>" +
      '<div class="mx-seg" style="height:8px">' + segs + "</div>" +
      '<h1 class="mx-elder-title' + (S.lang === "ar" ? " mx-ar" : "") + '">' + esc(stepTitle(st)) + "</h1>" +
      '<p class="mx-lead">' + esc(t("p1")) + "</p>" +
      '<button type="button" class="btn gold mx-btn mx-big" data-rm="audio" data-id="' + esc(st.id) + '" style="justify-content:flex-start;gap:14px;padding:0 18px;font-size:22px"><img src="manasik/ikon/audio.webp" alt="" width="48" height="48" loading="lazy" decoding="async">' + esc(t("listen")) + "</button>" +
      '<div style="text-align:center;font-size:12.5px;color:var(--fg3)"><span class="mx-ct" style="margin-inline-end:8px">' + esc(t("contoh")) + "</span>" + esc(S.audioNote || t("noAuto")) + "</div>" +
      (S.reciteNote ? '<p class="mx-note">' + esc(S.reciteNote) + "</p>" : "") +
      '<div class="mx-split even"><button type="button" class="btn ghost mx-btn mx-big" data-rm="step-prev" style="border-width:3px;border-color:#f5ecd8">' + backArrow() + " " + esc(t("back")) + '</button><button type="button" class="btn mx-btn mx-big" data-rm="step-next" style="background:#f5ecd8;color:#140f09;border-color:#f5ecd8">' + esc(t("lanjutPlain")) + " " + fwdArrow() + "</button></div>" +
      '<div style="display:flex;align-items:center;gap:12px;font-size:16px;font-weight:700"><span style="flex:1">' + esc(t("font")) + '</span><button type="button" class="mx-opt mx-az" data-rm="font" data-d="-1">A−</button><button type="button" class="mx-opt mx-az" data-rm="font" data-d="1" style="font-size:30px">A+</button></div>';
  }

  function ring(total, done) {
    var size = 224, r = 92, gap = 12, cx = size / 2, cy = size / 2, seg = 360 / total;
    var out = [];
    for (var i = 0; i < total; i++) {
      var a0 = -90 + i * seg + gap / 2;
      var a1 = -90 + (i + 1) * seg - gap / 2;
      var x0 = cx + r * Math.cos(a0 * Math.PI / 180);
      var y0 = cy + r * Math.sin(a0 * Math.PI / 180);
      var x1 = cx + r * Math.cos(a1 * Math.PI / 180);
      var y1 = cy + r * Math.sin(a1 * Math.PI / 180);
      var col = i < done ? "url(#bmMg)" : "rgba(245,236,216,.14)";
      out.push('<path d="M' + x0.toFixed(2) + "," + y0.toFixed(2) + " A" + r + "," + r + " 0 0 1 " + x1.toFixed(2) + "," + y1.toFixed(2) + '" fill="none" stroke="' + col + '" stroke-width="15" stroke-linecap="round"/>');
    }
    if (done > 0) {
      var ae = -90 + done * seg - gap / 2;
      var mx = cx + r * Math.cos(ae * Math.PI / 180);
      var my = cy + r * Math.sin(ae * Math.PI / 180);
      out.push('<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="9" fill="#f0d79a" stroke="#140f09" stroke-width="3"/>');
    }
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + " " + size + '" aria-hidden="true"><defs><linearGradient id="bmMg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6c77a"/><stop offset="1" stop-color="#c9a24a"/></linearGradient></defs>' + out.join("") + "</svg>";
  }

  function screenSim() {
    var lap = S.simLap;
    var next = Math.min(lap + 1, 7);
    var cue = lap >= 7
      ? esc(t("simDone"))
      : "<b>" + esc((S.lang === "ar" ? "الشوط " : "Putaran ") + digits(next) + " " + t("nextLap")) + "</b> " + esc(t("nextLapLead"));
    return backBtn(t("backUmrah")) +
      '<div class="eyebrow">' + esc(t("simEy")) + "</div><h1 style=\"margin-top:2px;font-size:30px\"" + (S.lang === "ar" ? ' class="mx-ar"' : "") + ">" + esc(t("simTitle")) + "</h1>" +
      '<p class="muted" style="font-size:13.5px">' + esc(t("simLead")) + "</p>" +
      '<div class="card lit" style="display:flex;flex-direction:column;align-items:center;padding:18px 10px 14px"><div style="position:relative;width:224px;height:224px">' + ring(7, lap) +
      '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="manasik/ikon/simulasi.webp" alt="" width="58" height="58" loading="lazy" decoding="async"><b style="font-family:var(--font-display);font-size:62px;line-height:1;color:#f7eedb">' + digits(lap) + '</b><span style="font-size:12px;color:var(--fg3);font-weight:700">' + esc(t("laps")) + '</span></div></div><span class="mx-ct" style="margin-top:8px">' + esc(t("contoh")) + "</span></div>" +
      '<div class="card" style="padding:12px 14px;display:flex;gap:10px;align-items:center"><span aria-hidden="true" style="font-size:18px">⏱</span><p style="font-size:13px">' + cue + "</p></div>" +
      '<button type="button" class="btn gold mx-btn" data-rm="sim-next">' + esc(t("lapBtn")) + " " + fwdArrow() + "</button>" +
      '<button type="button" class="btn ghost mx-btn" data-rm="sim-reset">↻ ' + esc(t("reset")) + "</button>";
  }

  function choiceBtn(letter, label, selected) {
    return '<button type="button" class="mx-opt' + (selected ? " sel" : "") + '" data-rm="choice" data-bucket="quiz" data-choice="' + letter + '"><span class="l">' + letter.toUpperCase() + "</span><span>" + esc(label) + "</span>" +
      (selected ? '<span class="tick">✓</span>' : "") + "</button>";
  }

  function screenQuiz() {
    var item = QUIZ[S.quizAt];
    var pick = S.quizPicks[item.id] || "";
    var width = Math.round(100 * (S.quizAt + 1) / QUIZ.length);
    return backBtn(t("backUmrah")) +
      '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' + esc(t("quizEy")) + "</div><h1 style=\"margin-top:2px;font-size:32px\"" + (S.lang === "ar" ? ' class="mx-ar"' : "") + ">" + esc(t("quizTitle")) + "</h1></div>" + icon("kuis", "l") + "</div>" +
      '<div style="display:flex;align-items:center;gap:10px"><span class="eyebrow" style="white-space:nowrap">' + esc(t("soal")) + " " + digits(S.quizAt + 1) + " " + t("of") + " " + digits(QUIZ.length) + '</span><div class="mx-prog" style="flex:1"><i style="width:' + width + '%"></i></div></div>' +
      '<div class="card lit"><span class="mx-ct">' + esc(t("soalBadge")) + '</span><h2 style="font-size:26px;line-height:1.15;color:#f7eedb;margin-top:8px">' + esc(t("qPrompt")) + "</h2></div>" +
      choiceBtn("a", t("qA"), pick === "a") +
      choiceBtn("b", t("qB"), pick === "b") +
      choiceBtn("c", t("qC"), pick === "c") +
      choiceBtn("d", t("qD"), pick === "d") +
      '<button type="button" class="btn gold mx-btn" data-rm="submit-quiz">' + esc(t("check")) + "</button>" +
      '<p class="mx-note">' + esc(S.quizChecked ? t("quizSaved") : t("quizNote")) + "</p>" +
      '<p class="mx-live" aria-live="polite">' + esc(S.live) + "</p>";
  }

  function gauge(p, col) {
    var size = 96, r = 40, w = 10, c = size / 2, L = 2 * Math.PI * r;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + " " + size + '" aria-hidden="true"><circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="rgba(245,236,216,.14)" stroke-width="' + w + '"/><circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-dasharray="' + (L * p).toFixed(1) + " " + L.toFixed(1) + '" transform="rotate(-90 ' + c + " " + c + ')"/></svg>';
  }

  function phasePct(rec, fallback) {
    if (!rec || !rec.total) return fallback;
    return Math.round(100 * rec.correct / rec.total);
  }

  function shortId() {
    var id = storage.getItem(Core.KEYS.localId);
    if (!id || !/^rm_[0-9a-f]{32}$/.test(id)) return "BM-7K2Q";
    return "BM-" + id.slice(-4).toUpperCase();
  }

  function screenResults() {
    var state = Core.readState(storage);
    var pre = phasePct(state.assess.pre, 40);
    var post = phasePct(state.assess.post, 80);
    var delta = post - pre;
    var chip = delta > 0 ? "▲ " + t("up") + " " + digits(delta) + " " + t("poin")
      : delta < 0 ? "▼ " + t("down") + " " + digits(Math.abs(delta)) + " " + t("poin")
      : t("flat");
    var rows = TOPICS.map(function (tp) {
      var name = S.lang === "ar" ? tp.ar : tp.id;
      return '<div class="mx-topic"><span>' + esc(name) + '</span><div class="mx-bars"><i class="pre" style="width:' + tp.pre + '%"></i><i class="post" style="width:' + tp.post + '%"></i></div><span style="text-align:end;color:var(--gold2)">' + digits(tp.post) + "%</span></div>";
    }).join("");
    var exportBlock = "";
    if (S.exportText) {
      exportBlock = "<h2 style=\"font-size:18px\">" + esc(t("qr")) + "</h2><p class=\"mx-note\">" + esc(t("threshold")) + '</p><pre class="rm-export" id="rmQr">' + esc(S.qr) + '</pre><pre class="rm-export" id="rmAgg">' + esc(S.exportText) + "</pre>";
    }
    return backBtn(t("backUmrah")) +
      '<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><div class="eyebrow">' + esc(t("resEy")) + "</div><h1 style=\"margin-top:2px;font-size:30px\"" + (S.lang === "ar" ? ' class="mx-ar"' : "") + ">" + esc(t("resTitle")) + "</h1></div>" + icon("kuis", "l") + "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
      '<div class="card" style="padding:14px 8px"><div class="mx-rg"><div style="position:relative;width:96px;height:96px">' + gauge(pre / 100, "#ab9b7c") + '<b style="position:absolute;inset:0;display:grid;place-items:center;font-family:var(--font-display);font-size:30px;color:#f7eedb">' + digits(pre) + '%</b></div><span class="eyebrow">' + esc(t("pre")) + "</span></div></div>" +
      '<div class="card lit" style="padding:14px 8px;border-color:var(--gold2)"><div class="mx-rg"><div style="position:relative;width:96px;height:96px">' + gauge(post / 100, "#e6c77a") + '<b style="position:absolute;inset:0;display:grid;place-items:center;font-family:var(--font-display);font-size:30px;color:#f7eedb">' + digits(post) + '%</b></div><span class="eyebrow">' + esc(t("post")) + "</span></div></div></div>" +
      '<div style="display:flex;justify-content:center"><span class="mx-chip on" style="font-size:13px;padding:6px 16px">' + esc(chip) + "</span></div>" +
      '<div class="card" style="display:flex;flex-direction:column;gap:9px;padding:14px"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:15px">' + esc(t("topics")) + '</b><span class="mx-ct">' + esc(t("contoh")) + "</span></div>" +
      rows +
      '<div style="display:flex;gap:14px;font-size:10.5px;color:var(--fg3)"><span>▬ ' + esc(t("preLeg")) + '</span><span style="color:var(--gold2)">▬ ' + esc(t("postLeg")) + "</span></div></div>" +
      '<p class="mx-note">' + esc(t("idLead")) + ' <b style="color:var(--gold2)">' + esc(shortId()) + "</b> · " + esc(t("idNote")) + "</p>" +
      '<div class="mx-split even"><button type="button" class="btn ghost mx-btn" data-rm="goto" data-screen="assess" data-phase="pre">' + esc(t("tesPre")) + '</button><button type="button" class="btn ghost mx-btn" data-rm="goto" data-screen="assess" data-phase="post">' + esc(t("tesPost")) + "</button></div>" +
      '<button type="button" class="btn ghost mx-btn" data-rm="download">⇪ ' + esc(t("export")) + "</button>" +
      '<p class="mx-note" style="margin-top:-6px;font-size:10.5px">' + esc(t("exportFine")) + "</p>" +
      exportBlock +
      '<button type="button" class="btn gold mx-btn" data-rm="home">' + esc(t("done")) + "</button>" +
      '<p class="mx-live" aria-live="polite">' + esc(S.live) + "</p>";
  }

  function assessItem() {
    if (!S.pack) return null;
    var phase = S.assessPhase === "post" ? "post" : "pre";
    var block = S.pack.assessments[phase];
    if (!block) return null;
    var id = S.assessOrder[S.assessAt];
    var item = null;
    for (var i = 0; i < block.items.length; i++) if (block.items[i].id === id) item = block.items[i];
    return { phase: phase, block: block, item: item };
  }

  function screenAssess() {
    if (S.packError) return backBtn(t("resTitle")) + '<p class="card">' + esc(t("badPack")) + "</p>";
    if (!S.pack) return backBtn(t("resTitle")) + "<p>" + esc(t("loading")) + "</p>";
    var ctx = assessItem();
    if (!ctx) return screenResults();
    var saved = Core.readState(storage).assess[ctx.phase];
    var head = backBtn(t("resTitle")) + "<div class=\"eyebrow\">" + esc(tx(ctx.block.title)) + "</div><h1>" + esc(ctx.phase === "post" ? t("tesPost") : t("tesPre")) + "</h1><p class=\"mx-note\" style=\"text-align:start\">" + esc(t("aid")) + "</p>";
    if (saved) {
      return head + '<p class="card">' + esc(t("locked")) + "</p><p>" + esc(t("score")) + ": " + digits(saved.correct) + " " + esc(t("of")) + " " + digits(saved.total) + "</p><p>" + esc(t("conf")) + ": " + (saved.confidence == null ? "—" : digits(saved.confidence)) + '</p><button type="button" class="btn gold mx-btn" data-rm="goto" data-screen="results">' + esc(t("done")) + "</button>";
    }
    if (ctx.phase === "pre" && Core.readState(storage).assess.post) {
      return head + '<p class="card">' + esc(t("preBlocked")) + '</p><button type="button" class="btn gold mx-btn" data-rm="goto" data-screen="results">' + esc(t("done")) + "</button>";
    }
    var item = ctx.item;
    if (!item) return head;
    var letters = "abcde";
    var opts = item.choices.map(function (c, i) {
      var letter = letters[i] || c.id;
      var on = S.assessPicks[item.id] === c.id;
      return '<button type="button" class="mx-opt' + (on ? " sel" : "") + '" data-rm="achoice" data-item="' + esc(item.id) + '" data-choice="' + esc(c.id) + '"><span class="l">' + esc(letter.toUpperCase()) + "</span><span>" + esc(tx(c.label)) + "</span>" + (on ? '<span class="tick">✓</span>' : "") + "</button>";
    }).join("");
    var last = S.assessAt >= S.assessOrder.length - 1;
    var conf = last
      ? "<p>" + esc(tx(ctx.block.confidencePrompt)) + '</p><div class="mx-conf">' + [1, 2, 3, 4, 5].map(function (n) {
        return '<button type="button" class="btn' + (S.confidence === n ? " gold" : " ghost") + '" data-rm="conf" data-n="' + n + '">' + digits(n) + "</button>";
      }).join("") + "</div>"
      : "";
    var btn = last
      ? '<button type="button" class="btn gold mx-btn" data-rm="submit-assess">' + esc(t("send")) + "</button>"
      : '<button type="button" class="btn gold mx-btn" data-rm="assess-next">' + esc(t("next")) + " " + fwdArrow() + "</button>";
    return head +
      '<div style="display:flex;align-items:center;gap:10px"><span class="eyebrow">' + esc(t("soal")) + " " + digits(S.assessAt + 1) + " " + t("of") + " " + digits(S.assessOrder.length) + '</span><div class="mx-prog" style="flex:1"><i style="width:' + Math.round(100 * (S.assessAt + 1) / S.assessOrder.length) + '%"></i></div></div>' +
      '<div class="card lit"><span class="mx-ct">' + esc(t("soalBadge")) + '</span><h2 style="font-size:22px;color:#f7eedb;margin-top:8px">' + esc(tx(item.prompt)) + "</h2></div>" +
      opts + conf + btn +
      (S.assessMsg ? '<p class="mx-live" aria-live="polite">' + esc(S.assessMsg) + "</p>" : "");
  }

  function screenHtml() {
    if (S.screen === "umrah") return screenList("umrah");
    if (S.screen === "haji") return screenList("haji");
    if (S.screen === "detail") return screenDetail();
    if (S.screen === "sim") return screenSim();
    if (S.screen === "quiz") return screenQuiz();
    if (S.screen === "assess") return screenAssess();
    if (S.screen === "results") return screenResults();
    return screenHubFull();
  }

  function zoomClass() {
    if (S.zoom > 0) return " rm-zoom-" + S.zoom;
    if (S.zoom < 0) return " rm-zoom--1";
    return "";
  }

  function render() {
    var sec = mount();
    sec.className = "page on" + (S.elderly ? " rm-elderly" : "") + zoomClass();
    sec.setAttribute("aria-label", brand());
    applyDir(true);
    var stack = sec.querySelector(".stack");
    if (stack) stack.innerHTML = screenHtml();
    var view = document.getElementById("view");
    if (view && sec.classList.contains("on")) view.scrollTop = 0;
  }

  function goScreen(name) {
    S.screen = name;
    S.live = "";
    S.wipeArm = false;
    if (name !== "results") { S.exportText = ""; S.qr = ""; }
    if (name !== "detail") { S.audioNote = ""; S.showRepeat = false; S.reciteNote = ""; }
    render();
  }

  function quizCorrectCount() {
    var n = 0;
    QUIZ.forEach(function (q) { if (S.quizPicks[q.id] === q.answer) n += 1; });
    return n;
  }

  function onClick(btn) {
    var act = btn.getAttribute("data-rm");
    if (btn.disabled) return;
    var heavy = act === "submit-quiz" || act === "submit-assess" || act === "sim-next" || act === "sim-reset" || act === "step-next" || act === "step-prev" || act === "wipe-yes" || act === "download" || act === "assess-next";
    if (heavy && guarded()) return;

    if (act === "home") {
      restoreDir();
      if (window.go) window.go("beranda");
      return;
    }
    if (act === "back") {
      if (S.screen === "detail" && S.elderly) { goScreen(S.track === "haji" ? "haji" : "umrah"); return; }
      if (S.screen === "detail") { goScreen(S.track === "haji" ? "haji" : "umrah"); return; }
      if (S.screen === "assess") { goScreen("results"); return; }
      if (S.screen === "hub") {
        restoreDir();
        if (window.go) window.go("beranda");
        return;
      }
      goScreen("hub");
      return;
    }
    if (act === "lang") {
      var lang = btn.getAttribute("data-lang");
      if (Core.setLang(storage, lang).ok) { S.lang = lang; render(); }
      return;
    }
    if (act === "elderly") {
      S.elderly = Core.setElderly(storage, !S.elderly);
      if (btn.getAttribute("data-open") && S.elderly) {
        S.track = "umrah";
        S.screen = "detail";
      }
      if (!S.elderly && S.screen === "detail") S.screen = "detail";
      render();
      return;
    }
    if (act === "font") {
      S.zoom = clamp(S.zoom + Number(btn.getAttribute("data-d") || 0), -1, 2);
      writeProg();
      render();
      return;
    }
    if (act === "goto") {
      var screen = btn.getAttribute("data-screen");
      if (screen === "haji" || screen === "umrah") S.track = screen;
      if (screen === "quiz") S.quizChecked = false;
      if (screen === "assess") {
        if (!S.pack) { goScreen("assess"); return; }
        S.assessPhase = btn.getAttribute("data-phase") === "post" ? "post" : "pre";
        var block = S.pack.assessments[S.assessPhase];
        S.assessOrder = Core.shuffle(block.items.map(function (it) { return it.id; }));
        S.assessAt = 0;
        S.assessPicks = {};
        S.confidence = 0;
        S.assessMsg = "";
      }
      goScreen(screen);
      return;
    }
    if (act === "step") {
      var track = btn.getAttribute("data-track") === "haji" ? "haji" : "umrah";
      var i = Number(btn.getAttribute("data-i"));
      S.track = track;
      setCur(track, i, null);
      S.audioNote = "";
      S.reciteNote = "";
      goScreen("detail");
      return;
    }
    if (act === "resume") {
      var tr = btn.getAttribute("data-track") === "haji" ? "haji" : "umrah";
      var info = cur(tr);
      var idx = info.done >= info.steps.length ? 0 : info.done;
      S.track = tr;
      setCur(tr, idx, null);
      goScreen("detail");
      return;
    }
    if (act === "step-prev" || act === "step-next") {
      var info2 = cur(S.track);
      var n = info2.at + (act === "step-next" ? 1 : -1);
      if (act === "step-next" && info2.at === info2.done && info2.done < info2.steps.length) {
        setCur(S.track, clamp(n, 0, info2.steps.length - 1), info2.done + 1);
      } else {
        if (n < 0) { goScreen(S.track === "haji" ? "haji" : "umrah"); return; }
        if (n >= info2.steps.length) { goScreen(S.track === "haji" ? "haji" : "umrah"); return; }
        setCur(S.track, n, null);
      }
      S.audioNote = "";
      S.reciteNote = "";
      render();
      return;
    }
    if (act === "audio") {
      var id = btn.getAttribute("data-id") || "";
      var ref = AUDIO[id] || "manasik/audio/placeholder-step.mp3";
      S.audioNote = t("audioMissing") + " " + ref;
      S.showRepeat = true;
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
    if (act === "choice") {
      var q = QUIZ[S.quizAt];
      if (!q) return;
      S.quizPicks[q.id] = btn.getAttribute("data-choice");
      S.quizChecked = false;
      writeProg();
      render();
      return;
    }
    if (act === "submit-quiz") {
      var correct = quizCorrectCount();
      Core.savePractice(storage, "quiz", correct, QUIZ.length);
      S.quizChecked = true;
      S.live = t("score") + ": " + correct + " " + t("of") + " " + QUIZ.length;
      if (S.quizAt < QUIZ.length - 1) S.quizAt += 1;
      else S.screen = "results";
      writeProg();
      render();
      return;
    }
    if (act === "achoice") {
      S.assessPicks[btn.getAttribute("data-item")] = btn.getAttribute("data-choice");
      render();
      return;
    }
    if (act === "conf") {
      S.confidence = Number(btn.getAttribute("data-n"));
      render();
      return;
    }
    if (act === "assess-next") {
      if (S.assessAt < S.assessOrder.length - 1) S.assessAt += 1;
      render();
      return;
    }
    if (act === "submit-assess") {
      if (!S.pack) return;
      var res = Core.submitAssessment(storage, S.pack, S.assessPhase, { answers: S.assessPicks, confidence: S.confidence });
      if (res.ok) {
        S.assessMsg = t("score") + ": " + res.result.correct + " " + t("of") + " " + res.result.total;
        S.screen = "results";
      } else {
        S.assessMsg = res.reason === "confidence" ? t("needConf") : (res.reason === "pre-after-post" ? t("preBlocked") : t("locked"));
      }
      render();
      return;
    }
    if (act === "sim-next") {
      if (S.simLap < 7) S.simLap += 1;
      if (S.simLap >= 7) Core.savePractice(storage, "sim", 7, 7);
      else Core.savePractice(storage, "sim", S.simLap, 7);
      Core.setSimIndex(storage, S.simLap);
      writeProg();
      render();
      return;
    }
    if (act === "sim-reset") {
      S.simLap = 0;
      Core.setSimIndex(storage, 0);
      writeProg();
      render();
      return;
    }
    if (act === "download") {
      try {
        var agg = Core.aggregate(storage, S.pack ? S.pack.packVersion : "");
        S.exportText = JSON.stringify(agg, null, 2);
        S.qr = Core.qrPayload(agg);
        if (S._exportUrl) URL.revokeObjectURL(S._exportUrl);
        var blob = new Blob([S.exportText], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        S._exportUrl = url;
        var a = document.createElement("a");
        a.href = url;
        a.download = "best-muslim-manasik-agregat.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () {
          if (S._exportUrl === url) { URL.revokeObjectURL(url); S._exportUrl = ""; }
        }, 1500);
        S.live = t("downloaded");
      } catch (e) {
        S.live = t("exportFine");
      }
      render();
      return;
    }
    if (act === "wipe") { S.wipeArm = true; render(); return; }
    if (act === "wipe-no") { S.wipeArm = false; render(); return; }
    if (act === "wipe-yes") {
      Core.clearDeviceData(storage);
      var lang = appLang();
      var screen = "hub";
      var seeded = blank();
      S.lang = Core.pickLang(storage, lang);
      S.elderly = false;
      S.zoom = 0;
      S.umrahAt = seeded.umrahAt;
      S.umrahDone = seeded.umrahDone;
      S.hajiAt = 0;
      S.hajiDone = 0;
      S.simLap = 3;
      S.quizAt = 1;
      S.quizPicks = { q2: "b" };
      S.quizChecked = false;
      S.wipeArm = false;
      S.live = t("wiped");
      S.seeded = true;
      S.screen = screen;
      render();
    }
  }

  window.BmRafiqManasik = {
    open: open,
    version: "0.1.0"
  };

  hookGo();
  syncFromStore();
  mount();
  open("hub");
})();
