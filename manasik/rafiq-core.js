/*! Best Muslim Manasik — on-device core (no network, no microphone, no account).
 *  Loaded only after the dev flag is on and #manasik opens. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.RafiqManasikCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var KEYS = {
    flag: "bm_rafiq_manasik",
    asr: "bm_rafiq_manasik_asr",
    lang: "bm_rafiq_lang",
    elderly: "bm_rafiq_elderly",
    localId: "bm_rafiq_local_id",
    state: "bm_rafiq_state",
    progress: "bm_bmm_ui"
  };

  var PACK_PATH = "manasik/pack-placeholder-0.0.1.json";
  var PUBLISH_MIN = 10;
  var ID_RE = /^rm_[0-9a-f]{32}$/;

  function memoryStorage(seed) {
    var d = Object.create(null);
    if (seed) {
      Object.keys(seed).forEach(function (k) { d[k] = String(seed[k]); });
    }
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(d, k) ? d[k] : null; },
      setItem: function (k, v) { d[k] = String(v); },
      removeItem: function (k) { delete d[k]; },
      dump: function () {
        var o = {};
        Object.keys(d).forEach(function (k) { o[k] = d[k]; });
        return o;
      }
    };
  }

  function paramsOf(search) {
    if (search && typeof search.get === "function") return search;
    var s = String(search || "");
    var q = s.indexOf("?");
    if (q >= 0) s = s.slice(q + 1);
    var h = s.indexOf("#");
    if (h >= 0) s = s.slice(0, h);
    return new URLSearchParams(s);
  }

  function applyQueryFlag(storage, search) {
    var q = paramsOf(search);
    var f = q.get("flag");
    if (f === "manasik") storage.setItem(KEYS.flag, "1");
    else if (f === "manasik-off") storage.removeItem(KEYS.flag);
    if (f === "manasik-asr") storage.setItem(KEYS.asr, "1");
    else if (f === "manasik-asr-off") storage.removeItem(KEYS.asr);
    return readFlags(storage);
  }

  function readFlags(storage) {
    return {
      enabled: storage.getItem(KEYS.flag) === "1",
      asr: storage.getItem(KEYS.asr) === "1"
    };
  }

  function pickLang(storage, appLang) {
    var local = storage.getItem(KEYS.lang);
    if (local === "id" || local === "ar") return local;
    return appLang === "ar" ? "ar" : "id";
  }

  function setLang(storage, lang) {
    if (lang !== "id" && lang !== "ar") return { ok: false, reason: "lang" };
    storage.setItem(KEYS.lang, lang);
    return { ok: true, lang: lang };
  }

  function dirFor(lang) { return lang === "ar" ? "rtl" : "ltr"; }

  function elderlyOn(storage) { return storage.getItem(KEYS.elderly) === "1"; }

  function setElderly(storage, on) {
    if (on) storage.setItem(KEYS.elderly, "1");
    else storage.removeItem(KEYS.elderly);
    return elderlyOn(storage);
  }

  function randomId(bytes) {
    var arr = bytes;
    if (!arr) {
      arr = new Uint8Array(16);
      crypto.getRandomValues(arr);
    }
    if (!arr || arr.length < 16) throw new Error("random");
    var hex = "";
    for (var i = 0; i < 16; i++) hex += (arr[i] & 255).toString(16).padStart(2, "0");
    return "rm_" + hex;
  }

  function ensureLocalId(storage, bytes) {
    var cur = storage.getItem(KEYS.localId);
    if (cur && ID_RE.test(cur)) return cur;
    var id = randomId(bytes);
    storage.setItem(KEYS.localId, id);
    return id;
  }

  function blankState() {
    return { stepId: "", simIndex: 0, quiz: null, sim: null, assess: { pre: null, post: null } };
  }

  function num(v) {
    return typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  }

  function str(v) { return typeof v === "string" ? v.slice(0, 40) : ""; }

  function clampConf(v) {
    return Number.isInteger(v) && v >= 1 && v <= 5 ? v : null;
  }

  function phaseRec(a) {
    if (!a || typeof a !== "object") return null;
    var conf = clampConf(a.confidence);
    return {
      correct: num(a.correct),
      total: num(a.total),
      confidence: conf,
      at: str(a.at)
    };
  }

  function practiceRec(a) {
    if (!a || typeof a !== "object") return null;
    return { correct: num(a.correct), total: num(a.total), at: str(a.at) };
  }

  function normalizeState(o) {
    var s = blankState();
    if (!o || typeof o !== "object") return s;
    if (typeof o.stepId === "string" && /^[a-z0-9-]{0,40}$/.test(o.stepId)) s.stepId = o.stepId;
    if (Number.isInteger(o.simIndex) && o.simIndex >= 0 && o.simIndex < 100) s.simIndex = o.simIndex;
    s.quiz = practiceRec(o.quiz);
    s.sim = practiceRec(o.sim);
    var assess = o.assess || {};
    s.assess.pre = phaseRec(assess.pre);
    s.assess.post = phaseRec(assess.post);
    return s;
  }

  function readState(storage) {
    try {
      var raw = storage.getItem(KEYS.state);
      if (!raw) return blankState();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return blankState();
    }
  }

  function writeState(storage, state) {
    var clean = normalizeState(state);
    storage.setItem(KEYS.state, JSON.stringify(clean));
    return clean;
  }

  function clearDeviceData(storage) {
    storage.removeItem(KEYS.localId);
    storage.removeItem(KEYS.state);
    storage.removeItem(KEYS.lang);
    storage.removeItem(KEYS.elderly);
    storage.removeItem(KEYS.progress);
  }

  function canonicalize(value) {
    if (value === null) return "null";
    var t = typeof value;
    if (t === "number") {
      if (!Number.isFinite(value)) throw new Error("bad-number");
      return JSON.stringify(value);
    }
    if (t === "boolean" || t === "string") return JSON.stringify(value);
    if (Array.isArray(value)) return "[" + value.map(canonicalize).join(",") + "]";
    if (t === "object") {
      var keys = Object.keys(value).filter(function (k) { return k !== "checksum"; }).sort();
      return "{" + keys.map(function (k) {
        return JSON.stringify(k) + ":" + canonicalize(value[k]);
      }).join(",") + "}";
    }
    throw new Error("bad-type");
  }

  function sha256Hex(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    });
  }

  function verifyChecksum(pack) {
    var expect = pack && pack.checksum && pack.checksum.value;
    return sha256Hex(canonicalize(pack)).then(function (got) {
      return { ok: typeof expect === "string" && got === expect, value: got };
    });
  }

  function isLoc(o, errors, path, placeholder) {
    if (!o || typeof o !== "object" || typeof o.id !== "string" || typeof o.ar !== "string") {
      errors.push(path);
      return;
    }
    if (!o.id.length || !o.ar.length || o.id.length > 800 || o.ar.length > 800) errors.push(path + "-len");
    if (placeholder && (o.id.indexOf("PLACEHOLDER") < 0 || o.ar.indexOf("PLACEHOLDER") < 0)) {
      errors.push(path + "-placeholder");
    }
    if (/https?:\/\//i.test(o.id + "\n" + o.ar)) errors.push(path + "-source");
  }

  function checkDalil(d, errors, path) {
    if (!d || typeof d !== "object" || Array.isArray(d)) { errors.push(path); return; }
    ["source", "grade", "madhhab", "translationSource", "locator"].forEach(function (k) {
      if (typeof d[k] !== "string") errors.push(path + "." + k);
    });
    if (typeof d.grade === "string" && d.grade && d.grade !== "sahih" && d.grade !== "hasan") errors.push(path + ".grade");
    if (typeof d.madhhab === "string" && d.madhhab && !/^(syafii|hanafi|maliki|hanbali)$/.test(d.madhhab)) errors.push(path + ".madhhab");
    ["source", "grade", "madhhab", "translationSource", "locator"].forEach(function (k) {
      if (typeof d[k] === "string" && /https?:\/\//i.test(d[k])) errors.push(path + "." + k + "-forbidden");
      if (typeof d[k] === "string" && d[k].length > 120) errors.push(path + "." + k + "-len");
    });
  }

  function checkItem(it, errors, path, placeholder) {
    if (!it || typeof it !== "object") { errors.push(path); return; }
    if (typeof it.id !== "string" || !/^[a-z0-9-]{1,40}$/.test(it.id)) errors.push(path + ".id");
    isLoc(it.prompt, errors, path + ".prompt", placeholder);
    if (!Array.isArray(it.choices) || it.choices.length < 2 || it.choices.length > 5) errors.push(path + ".choices");
    var ids = {};
    (it.choices || []).forEach(function (c, i) {
      if (!c || typeof c.id !== "string" || !/^[a-z0-9]{1,8}$/.test(c.id)) errors.push(path + ".choice" + i);
      else ids[c.id] = true;
      isLoc(c && c.label, errors, path + ".label" + i, placeholder);
    });
    if (typeof it.answerId !== "string" || !ids[it.answerId]) errors.push(path + ".answerId");
    checkDalil(it.dalil, errors, path + ".dalil");
  }

  function validatePack(pack) {
    var errors = [];
    if (!pack || typeof pack !== "object") return { ok: false, errors: ["pack"] };
    if (pack.schemaVersion !== 1) errors.push("schemaVersion");
    if (typeof pack.packId !== "string" || !/^[a-z0-9-]{1,64}$/.test(pack.packId)) errors.push("packId");
    if (typeof pack.packVersion !== "string" || !/^[0-9]+\.[0-9]+\.[0-9]+$/.test(pack.packVersion)) errors.push("packVersion");
    if (pack.contentStatus !== "placeholder" && pack.contentStatus !== "reviewed") errors.push("contentStatus");
    var placeholder = pack.contentStatus === "placeholder";
    if (!pack.checksum || pack.checksum.algorithm !== "sha256" || typeof pack.checksum.value !== "string" || !/^[a-f0-9]{64}$/.test(pack.checksum.value)) {
      errors.push("checksum");
    }
    if (!Array.isArray(pack.languages) || pack.languages.indexOf("id") < 0 || pack.languages.indexOf("ar") < 0) errors.push("languages");
    isLoc(pack.notice, errors, "notice", placeholder);
    if (!Array.isArray(pack.steps) || !pack.steps.length) errors.push("steps");
    (pack.steps || []).forEach(function (st, i) {
      var p = "steps[" + i + "]";
      if (!st || typeof st.id !== "string" || !/^[a-z0-9-]{1,40}$/.test(st.id)) errors.push(p + ".id");
      if (typeof st.order !== "number") errors.push(p + ".order");
      if (typeof st.rite !== "string" || !/^[a-z0-9-]{1,32}$/.test(st.rite)) errors.push(p + ".rite");
      isLoc(st.title, errors, p + ".title", placeholder);
      isLoc(st.body, errors, p + ".body", placeholder);
      if (typeof st.audioRef !== "string" || !/^manasik\/audio\/[a-z0-9][a-z0-9._-]*\.mp3$/.test(st.audioRef)) errors.push(p + ".audioRef");
      if (st.audioStatus !== "missing-placeholder" && st.audioStatus !== "bundled") errors.push(p + ".audioStatus");
      checkDalil(st.dalil, errors, p + ".dalil");
    });
    if (!Array.isArray(pack.quizzes)) errors.push("quizzes");
    (pack.quizzes || []).forEach(function (qz, i) {
      var p = "quizzes[" + i + "]";
      if (!qz || (qz.kind !== "knowledge" && qz.kind !== "simulation")) errors.push(p + ".kind");
      if (typeof qz.id !== "string") errors.push(p + ".id");
      isLoc(qz.title, errors, p + ".title", placeholder);
      if (!Array.isArray(qz.items) || !qz.items.length) errors.push(p + ".items");
      (qz.items || []).forEach(function (it, j) { checkItem(it, errors, p + ".items[" + j + "]", placeholder); });
    });
    ["pre", "post"].forEach(function (ph) {
      var block = pack.assessments && pack.assessments[ph];
      var p = "assessments." + ph;
      if (!block || block.phase !== ph) { errors.push(p); return; }
      isLoc(block.title, errors, p + ".title", placeholder);
      isLoc(block.confidencePrompt, errors, p + ".confidencePrompt", placeholder);
      if (!Array.isArray(block.items) || !block.items.length) errors.push(p + ".items");
      (block.items || []).forEach(function (it, j) { checkItem(it, errors, p + ".items[" + j + "]", placeholder); });
    });
    if (pack.recitation) {
      isLoc(pack.recitation.title, errors, "recitation.title", placeholder);
      isLoc(pack.recitation.line, errors, "recitation.line", placeholder);
      isLoc(pack.recitation.disclaimer, errors, "recitation.disclaimer", placeholder);
      if (typeof pack.recitation.audioRef !== "string" || !/^manasik\/audio\/[a-z0-9][a-z0-9._-]*\.mp3$/.test(pack.recitation.audioRef)) {
        errors.push("recitation.audioRef");
      }
    }
    return { ok: errors.length === 0, errors: errors };
  }

  function shuffle(list, rng) {
    var a = list.slice();
    var rand = rng || Math.random;
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function scoreItems(items, answers) {
    var map = answers && typeof answers === "object" ? answers : {};
    var correct = 0;
    var detail = (items || []).map(function (it) {
      var given = Object.prototype.hasOwnProperty.call(map, it.id) ? map[it.id] : null;
      var ok = given != null && given === it.answerId;
      if (ok) correct += 1;
      return { id: it.id, correct: ok };
    });
    return { correct: correct, total: (items || []).length, detail: detail };
  }

  function savePractice(storage, kind, correct, total, nowIso) {
    if (kind !== "quiz" && kind !== "sim") return { ok: false, reason: "kind" };
    if (!Number.isInteger(correct) || !Number.isInteger(total) || total < 1 || correct < 0 || correct > total) {
      return { ok: false, reason: "score" };
    }
    var state = readState(storage);
    var rec = { correct: correct, total: total, at: nowIso || new Date().toISOString() };
    state[kind] = rec;
    writeState(storage, state);
    return { ok: true, record: rec };
  }

  function setStep(storage, stepId) {
    if (typeof stepId !== "string" || !/^[a-z0-9-]{1,40}$/.test(stepId)) return { ok: false, reason: "step" };
    var state = readState(storage);
    state.stepId = stepId;
    writeState(storage, state);
    return { ok: true };
  }

  function setSimIndex(storage, index) {
    if (!Number.isInteger(index) || index < 0) return { ok: false, reason: "index" };
    var state = readState(storage);
    state.simIndex = index;
    writeState(storage, state);
    return { ok: true };
  }

  function submitAssessment(storage, pack, phase, input, nowIso, bytes) {
    if (phase !== "pre" && phase !== "post") return { ok: false, reason: "phase" };
    var state = readState(storage);
    if (state.assess[phase]) return { ok: false, reason: "locked", result: state.assess[phase] };
    if (phase === "pre" && state.assess.post) return { ok: false, reason: "pre-after-post" };
    var block = pack && pack.assessments && pack.assessments[phase];
    if (!block || !Array.isArray(block.items) || !block.items.length) return { ok: false, reason: "no-items" };
    var conf = input && input.confidence;
    if (!Number.isInteger(conf) || conf < 1 || conf > 5) return { ok: false, reason: "confidence" };
    var scored = scoreItems(block.items, input && input.answers);
    state.assess[phase] = {
      correct: scored.correct,
      total: scored.total,
      confidence: conf,
      at: nowIso || new Date().toISOString()
    };
    var id = ensureLocalId(storage, bytes);
    writeState(storage, state);
    return { ok: true, localId: id, result: state.assess[phase] };
  }

  function mean(rec) {
    if (!rec || !rec.total) return null;
    return rec.correct / rec.total;
  }

  function aggregate(storage, packVersion, nowIso) {
    var state = readState(storage);
    var id = storage.getItem(KEYS.localId);
    if (!id || !ID_RE.test(id)) id = null;
    var pre = state.assess.pre;
    var post = state.assess.post;
    var participants = pre || post ? 1 : 0;
    var preM = mean(pre);
    var postM = mean(post);
    return {
      kind: "rafiq-manasik-aggregate",
      schemaVersion: 1,
      packVersion: typeof packVersion === "string" ? packVersion : "",
      exportedAt: nowIso || new Date().toISOString(),
      localId: id,
      participants: participants,
      publishable: participants >= PUBLISH_MIN,
      knowledge: {
        preCorrect: pre ? pre.correct : null,
        preTotal: pre ? pre.total : null,
        postCorrect: post ? post.correct : null,
        postTotal: post ? post.total : null,
        preMean: preM,
        postMean: postM,
        delta: preM != null && postM != null ? postM - preM : null
      },
      confidence: {
        pre: pre ? pre.confidence : null,
        post: post ? post.confidence : null
      },
      practice: {
        quizCorrect: state.quiz ? state.quiz.correct : null,
        quizTotal: state.quiz ? state.quiz.total : null,
        simCorrect: state.sim ? state.sim.correct : null,
        simTotal: state.sim ? state.sim.total : null,
        lastStepId: state.stepId || ""
      },
      note: "Agregat lokal berpseudonim. Bukan data pribadi. Tidak diunggah."
    };
  }

  function bytesToB64Url(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    var b64;
    if (typeof btoa === "function") b64 = btoa(bin);
    else b64 = Buffer.from(bytes).toString("base64");
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function qrPayload(agg) {
    var json = JSON.stringify(agg);
    return "RM1." + bytesToB64Url(new TextEncoder().encode(json));
  }

  function decodeQrPayload(payload) {
    if (typeof payload !== "string" || payload.indexOf("RM1.") !== 0) return null;
    var b64 = payload.slice(4).replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    var bin;
    if (typeof atob === "function") bin = atob(b64);
    else bin = Buffer.from(b64, "base64").toString("binary");
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  function recitationEngine(asrEnabled) {
    return {
      id: "on-device-interface",
      implemented: false,
      subFlag: !!asrEnabled,
      usesCloud: false,
      usesWebSpeech: false,
      storesAudio: false,
      uploadsAudio: false,
      available: function () { return false; },
      start: function () {
        return Promise.reject(Object.assign(new Error("not-implemented"), { code: "not-implemented" }));
      }
    };
  }

  function externalAppStub() {
    return { enabled: false, name: "", url: "", reason: "disabled-skeleton" };
  }

  return {
    KEYS: KEYS,
    PACK_PATH: PACK_PATH,
    PUBLISH_MIN: PUBLISH_MIN,
    memoryStorage: memoryStorage,
    applyQueryFlag: applyQueryFlag,
    readFlags: readFlags,
    pickLang: pickLang,
    setLang: setLang,
    dirFor: dirFor,
    elderlyOn: elderlyOn,
    setElderly: setElderly,
    randomId: randomId,
    ensureLocalId: ensureLocalId,
    readState: readState,
    clearDeviceData: clearDeviceData,
    canonicalize: canonicalize,
    sha256Hex: sha256Hex,
    verifyChecksum: verifyChecksum,
    validatePack: validatePack,
    shuffle: shuffle,
    scoreItems: scoreItems,
    savePractice: savePractice,
    setStep: setStep,
    setSimIndex: setSimIndex,
    submitAssessment: submitAssessment,
    aggregate: aggregate,
    qrPayload: qrPayload,
    decodeQrPayload: decodeQrPayload,
    recitationEngine: recitationEngine,
    externalAppStub: externalAppStub
  };
});
