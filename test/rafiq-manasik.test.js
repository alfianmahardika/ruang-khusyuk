import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const Core = require(path.join(root, "manasik/rafiq-core.js"));

const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const hi = Math.max(lum(a), lum(b));
  const lo = Math.min(lum(a), lum(b));
  return (hi + 0.05) / (lo + 0.05);
}

function bootLazy({ search = "", hash = "#beranda", store = {} } = {}) {
  const scripts = [];
  const links = [];
  const pending = [];
  const document = {
    readyState: "complete",
    head: {
      appendChild(el) {
        if (el.tag === "script") scripts.push(el.src);
        else links.push(el.href);
        if (el.onload) el.onload();
      }
    },
    querySelector() { return null; },
    getElementById() { return null; },
    querySelectorAll() { return []; },
    createElement(tag) {
      return {
        tag, rel: "", href: "", src: "", async: false,
        setAttribute() {},
        appendChild() {},
        classList: { contains() { return false; } }
      };
    },
    addEventListener() {},
    dispatchEvent() {}
  };
  const localStorage = {
    data: Object.assign({}, store),
    getItem(k) { return Object.prototype.hasOwnProperty.call(this.data, k) ? this.data[k] : null; },
    setItem(k, v) { this.data[k] = String(v); },
    removeItem(k) { delete this.data[k]; }
  };
  const location = { hash, search, pathname: "/" };
  const sandbox = {
    document,
    location,
    localStorage,
    URLSearchParams,
    CustomEvent: class CustomEvent {
      constructor(type, init) { this.type = type; this.detail = init && init.detail; }
    },
    MutationObserver: class { observe() {} },
    setTimeout(fn, ms) { if ((ms || 0) < 500) pending.push(fn); return pending.length; },
    clearTimeout() {},
    setInterval() { return 0; },
    clearInterval() {},
    addEventListener() {},
    console
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(read("bm-lazy.js"), sandbox, { filename: "bm-lazy.js" });
  return (async () => {
    for (let i = 0; i < 12; i++) {
      pending.splice(0).forEach((fn) => fn());
      await Promise.resolve();
    }
    return { scripts, links, storage: localStorage.data };
  })();
}

test("feature flag is off unless the dev query or localStorage key is set", () => {
  const s = Core.memoryStorage();
  assert.equal(Core.readFlags(s).enabled, false);
  assert.equal(Core.readFlags(s).asr, false);
  assert.equal(Core.applyQueryFlag(s, "").enabled, false);
  assert.equal(Core.applyQueryFlag(s, "?flag=manasik").enabled, true);
  assert.equal(s.getItem(Core.KEYS.flag), "1");
  assert.equal(Core.applyQueryFlag(s, "?flag=manasik-off").enabled, false);
  assert.equal(s.getItem(Core.KEYS.flag), null);
  assert.equal(Core.applyQueryFlag(s, "?flag=manasik-asr").asr, true);
  assert.equal(Core.readFlags(s).enabled, false);
  assert.equal(Core.applyQueryFlag(s, "?flag=manasik-asr-off").asr, false);
});

test("language is Indonesian or Arabic, with RTL only for Arabic", () => {
  const s = Core.memoryStorage();
  assert.equal(Core.pickLang(s, "en"), "id");
  assert.equal(Core.pickLang(s, "ar"), "ar");
  assert.equal(Core.setLang(s, "ar").ok, true);
  assert.equal(Core.pickLang(s, "en"), "ar");
  assert.equal(Core.dirFor("ar"), "rtl");
  assert.equal(Core.dirFor("id"), "ltr");
  assert.equal(Core.setLang(s, "en").ok, false);
  assert.equal(Core.setElderly(s, true), true);
  assert.equal(Core.setElderly(s, false), false);
});

test("placeholder pack matches the schema contract and its checksum", async () => {
  const schema = JSON.parse(read("manasik/content-pack.schema.json"));
  const pack = JSON.parse(read("manasik/pack-placeholder-0.0.1.json"));
  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  assert.equal(schema.properties.schemaVersion.const, 1);
  for (const key of ["source", "grade", "madhhab", "translationSource", "locator"]) {
    assert.ok(schema.$defs.dalil.required.includes(key));
  }
  assert.deepEqual(schema.properties.languages.items.enum, ["id", "ar"]);
  const checked = Core.validatePack(pack);
  assert.deepEqual(checked.errors, []);
  const sum = await Core.verifyChecksum(pack);
  assert.equal(sum.ok, true);
  assert.equal(pack.contentStatus, "placeholder");
  assert.equal(pack.packVersion, "0.0.1");
  assert.deepEqual(pack.languages, ["id", "ar"]);
  const text = JSON.stringify(pack);
  const outsideName = ["nu", "suk"].join("");
  const outsideBook = ["keme", "nag"].join("");
  const outsideCorpus = ["tan", "zil"].join("");
  assert.equal(new RegExp(outsideName + "|" + outsideBook + "|" + outsideCorpus, "i").test(text), false);
  function walk(node) {
    if (!node || typeof node !== "object") return;
    if (typeof node.id === "string" && typeof node.ar === "string" && node.id.length < 800) {
      assert.match(node.id, /PLACEHOLDER/);
      assert.match(node.ar, /PLACEHOLDER/);
    }
    if (typeof node.source === "string" && "grade" in node) {
      assert.equal(node.source, "");
      assert.equal(node.grade, "");
      assert.equal(node.madhhab, "");
      assert.equal(node.translationSource, "");
      assert.equal(node.locator, "");
    }
    for (const v of Object.values(node)) walk(v);
  }
  walk(pack);
  const tampered = JSON.parse(JSON.stringify(pack));
  tampered.notice.id += " x";
  assert.equal((await Core.verifyChecksum(tampered)).ok, false);
  assert.equal(fs.existsSync(path.join(root, "manasik/audio")), false);
});

test("quiz score follows the item id, and a skipped item is not correct", () => {
  const items = [
    { id: "q1", answerId: "a" },
    { id: "q2", answerId: "b" },
    { id: "q3", answerId: "a" }
  ];
  const scored = Core.scoreItems(items, { q2: "b" });
  assert.equal(scored.correct, 1);
  assert.equal(scored.total, 3);
  const order = Core.shuffle(items.map((it) => it.id), () => 0);
  assert.deepEqual(order.slice().sort(), ["q1", "q2", "q3"]);
  assert.notDeepEqual(order, ["q1", "q2", "q3"]);
  const byId = Object.fromEntries(items.map((it) => [it.id, it.answerId]));
  assert.equal(byId[order[0]], items.find((it) => it.id === order[0]).answerId);
});

test("pre/post uses only a random local id and locks each phase", () => {
  const pack = JSON.parse(read("manasik/pack-placeholder-0.0.1.json"));
  const s = Core.memoryStorage();
  const bytes = Uint8Array.from({ length: 16 }, () => 4);
  const answers = Object.fromEntries(pack.assessments.pre.items.map((it) => [it.id, "a"]));
  const missing = Core.submitAssessment(s, pack, "pre", { answers, confidence: 0 }, "2026-12-04T00:00:00.000Z", bytes);
  assert.equal(missing.ok, false);
  const first = Core.submitAssessment(s, pack, "pre", { answers, confidence: 4, name: "Should Not Stick", nik: "123" }, "2026-12-04T00:00:00.000Z", bytes);
  assert.equal(first.ok, true);
  assert.equal(first.localId, "rm_" + "04".repeat(16));
  assert.equal(first.result.correct, 3);
  assert.equal(JSON.stringify(s.dump()).includes("Should Not Stick"), false);
  assert.equal(JSON.stringify(s.dump()).includes("123"), false);
  const again = Core.submitAssessment(s, pack, "pre", { answers, confidence: 5 }, "2026-12-04T00:00:00.000Z", bytes);
  assert.equal(again.reason, "locked");
  const post = Core.submitAssessment(s, pack, "post", { answers: {}, confidence: 2 }, "2026-12-04T01:00:00.000Z", bytes);
  assert.equal(post.ok, true);
  assert.equal(post.result.correct, 0);
  const onlyPost = Core.memoryStorage();
  Core.submitAssessment(onlyPost, pack, "post", { answers: {}, confidence: 2 }, "2026-12-04T01:00:00.000Z", bytes);
  const latePre = Core.submitAssessment(onlyPost, pack, "pre", { answers, confidence: 3 }, "2026-12-04T02:00:00.000Z", bytes);
  assert.equal(latePre.reason, "pre-after-post");
});

test("aggregate export has no personal fields and stays under the publish threshold", async () => {
  const pack = JSON.parse(read("manasik/pack-placeholder-0.0.1.json"));
  const s = Core.memoryStorage();
  s.setItem(Core.KEYS.state, JSON.stringify({
    stepId: "ihram",
    assess: { pre: { correct: 1, total: 3, confidence: 5, at: "2026-12-04T00:00:00.000Z", name: "Hidden" } },
    name: "Hidden"
  }));
  s.setItem(Core.KEYS.localId, "user@example.com");
  const emptyId = Core.aggregate(s, pack.packVersion, "2026-12-04T03:00:00.000Z");
  assert.equal(emptyId.localId, null);
  assert.equal(JSON.stringify(emptyId).includes("Hidden"), false);
  assert.equal(JSON.stringify(emptyId).includes("example.com"), false);
  const bytes = Uint8Array.from({ length: 16 }, () => 9);
  Core.submitAssessment(s, pack, "post", { answers: { post1: "a" }, confidence: 3 }, "2026-12-04T04:00:00.000Z", bytes);
  const agg = Core.aggregate(s, pack.packVersion, "2026-12-04T05:00:00.000Z");
  assert.equal(agg.kind, "rafiq-manasik-aggregate");
  assert.equal(agg.participants, 1);
  assert.equal(agg.publishable, false);
  assert.equal(agg.localId, "rm_" + "09".repeat(16));
  assert.equal(agg.knowledge.postCorrect, 1);
  assert.equal(agg.knowledge.postTotal, 3);
  assert.equal(agg.confidence.post, 3);
  assert.equal("answers" in agg, false);
  const decoded = Core.decodeQrPayload(Core.qrPayload(agg));
  assert.equal(decoded.localId, agg.localId);
  assert.equal(decoded.publishable, false);
  Core.clearDeviceData(s);
  assert.equal(s.getItem(Core.KEYS.localId), null);
  assert.equal(s.getItem(Core.KEYS.state), null);
  s.setItem(Core.KEYS.flag, "1");
  Core.clearDeviceData(s);
  assert.equal(s.getItem(Core.KEYS.flag), "1");
});

test("recitation engine is an unimplemented on-device interface", async () => {
  for (const on of [false, true]) {
    const engine = Core.recitationEngine(on);
    assert.equal(engine.implemented, false);
    assert.equal(engine.available(), false);
    assert.equal(engine.usesCloud, false);
    assert.equal(engine.usesWebSpeech, false);
    assert.equal(engine.storesAudio, false);
    assert.equal(engine.uploadsAudio, false);
    assert.equal(engine.subFlag, on);
    await assert.rejects(engine.start(), (err) => err.code === "not-implemented");
  }
  const link = Core.externalAppStub();
  assert.equal(link.enabled, false);
  assert.equal(link.url, "");
  assert.equal(link.name, "");
});

test("palette contrast meets the lab thresholds on espresso and gold", () => {
  assert.ok(contrast("#F5ECD8", "#140f09") >= 7);
  assert.ok(contrast("#1a1208", "#E6C77A") >= 4.5);
  const css = read("bm-rafiq-manasik.css");
  assert.match(css, /#140f09/i);
  assert.match(css, /#F5ECD8/i);
  assert.match(css, /#E6C77A/i);
  assert.match(css, /#page-manasik\.rm-elderly \.rm-btn\.gold/);
  assert.equal(/#0F3D2E|#0a5a3e|#3fae84|rgba\(126,\s*201,\s*173/i.test(css), false);
});

test("new module source stays on-device and does not name a prohibited brand", () => {
  const files = [
    "bm-rafiq-manasik.js",
    "bm-rafiq-manasik.css",
    "bm-lazy.js",
    "manasik/rafiq-core.js",
    "manasik/content-pack.schema.json",
    "manasik/pack-placeholder-0.0.1.json"
  ];
  const engine = new RegExp(
    ["nu", "suk"].join("") + "|SpeechRecognition|webkitSpeechRecognition|speechSynthesis|getUserMedia|mediaDevices|" + ["tan", "zil"].join(""),
    "i"
  );
  const book = new RegExp(["keme", "nag"].join(""), "i");
  for (const rel of files) {
    assert.equal(engine.test(read(rel)), false, rel);
    if (rel !== "bm-rafiq-manasik.js") assert.equal(book.test(read(rel)), false, rel);
  }
  const travelLine = read("bm-rafiq-manasik.js").match(/berizin [^"]+/);
  assert.ok(travelLine, "travel subtitle");
  const bookHits = read("bm-rafiq-manasik.js").match(new RegExp(book.source, "gi")) || [];
  assert.equal(bookHits.length, 1);
  const ui = read("bm-rafiq-manasik.js");
  assert.match(ui, /manasik\/pack-placeholder-0\.0\.1\.json|PACK_PATH/);
  assert.equal(/https?:\/\//.test(ui), false);
  const index = read("index.html");
  assert.match(index, /loginEnabled:false/);
  assert.match(index, /id="page-umrah"/);
  assert.equal(index.includes("bm-rafiq-manasik"), false);
  assert.equal(index.includes("page-manasik"), false);
  const lazy = read("bm-lazy.js");
  assert.match(lazy, /if \(rafiqFlagOn\(\)\) \{[\s\S]*FEATS\.manasik/);
  assert.equal(/^\s*manasik:/m.test(lazy), false);
});

test("with the flag off, startup does not request the manasik scripts", async () => {
  const off = await bootLazy({ hash: "#manasik", search: "" });
  assert.equal(off.scripts.some((src) => /rafiq|manasik/.test(src)), false);
  const onHome = await bootLazy({ hash: "#beranda", search: "?flag=manasik" });
  assert.equal(onHome.storage.bm_rafiq_manasik, "1");
  assert.equal(onHome.scripts.some((src) => /bm-rafiq-manasik|rafiq-core/.test(src)), false);
  assert.equal(onHome.links.some((href) => /bm-rafiq-manasik/.test(href)), false);
  const onHash = await bootLazy({ hash: "#manasik", search: "?flag=manasik" });
  assert.ok(onHash.scripts.includes("manasik/rafiq-core.js"));
  assert.ok(onHash.scripts.includes("bm-rafiq-manasik.js"));
  assert.ok(onHash.links.includes("bm-rafiq-manasik.css"));
  const offAgain = await bootLazy({ hash: "#beranda", search: "?flag=manasik-off", store: { bm_rafiq_manasik: "1" } });
  assert.equal(offAgain.storage.bm_rafiq_manasik, undefined);
  assert.equal(offAgain.scripts.some((src) => /bm-rafiq-manasik|rafiq-core/.test(src)), false);
});

test("user-facing name is Best Muslim Manasik in Indonesian and Arabic", () => {
  const ui = read("bm-rafiq-manasik.js");
  const lazy = read("bm-lazy.js");
  const docs = read("docs/RAFIQ-MANASIK.md");
  for (const src of [ui, lazy, docs]) {
    assert.match(src, /Best Muslim Manasik/);
    assert.match(src, /مناسك بست مسلم/);
    assert.equal(src.includes("Rafiq Manasik"), false, src.slice(0, 24));
    assert.equal(src.includes("رفيق المناسك"), false);
  }
  assert.match(ui, /Manasik, travel|Manasik Haji|Manasik Umrah|Paket travel/);
  assert.match(ui, /data-go="umrah"/);
  assert.equal(/new Audio|Audio\(/.test(ui), false);
});

test("webp icons are small and the device wipe removes progress", () => {
  const dir = path.join(root, "manasik/ikon");
  const names = ["manasik", "haji", "umrah", "simulasi", "kuis", "lansia", "audio", "materi", "travel"];
  for (const name of names) {
    const file = path.join(dir, name + ".webp");
    const stat = fs.statSync(file);
    assert.ok(stat.size < 12 * 1024, name + " " + stat.size);
    assert.ok(stat.size > 500, name);
  }
  const s = Core.memoryStorage();
  s.setItem(Core.KEYS.progress, "{\"simLap\":3}");
  s.setItem(Core.KEYS.flag, "1");
  s.setItem(Core.KEYS.localId, "rm_" + "ab".repeat(16));
  Core.clearDeviceData(s);
  assert.equal(s.getItem(Core.KEYS.progress), null);
  assert.equal(s.getItem(Core.KEYS.localId), null);
  assert.equal(s.getItem(Core.KEYS.flag), "1");
});

test("flag on paints the Beranda card and retitles pillar 5 without loading the module", async () => {
  const els = new Map();
  function el(tag) {
    const node = {
      tag,
      _id: "",
      className: "",
      type: "",
      children: [],
      parent: null,
      attrs: {},
      textContent: "",
      alt: "",
      src: "",
      width: 0,
      height: 0,
      loading: "",
      decoding: "",
      nextElementSibling: null,
      classList: {
        add(c) { node.className += (node.className ? " " : "") + c; }
      },
      setAttribute(k, v) { node.attrs[k] = v; },
      getAttribute(k) { return node.attrs[k] || null; },
      appendChild(child) {
        child.parent = node;
        node.children.push(child);
        if (child._id) els.set(child._id, child);
        return child;
      },
      insertAdjacentElement(where, child) {
        child.parent = node.parent;
        if (child._id) els.set(child._id, child);
        if (where === "afterend" && node.parent) {
          const i = node.parent.children.indexOf(node);
          node.parent.children.splice(i + 1, 0, child);
          node.nextElementSibling = child;
        }
        return child;
      },
      querySelector(sel) {
        const all = [];
        (function walk(n) { all.push(n); (n.children || []).forEach(walk); })(node);
        if (sel === '[data-rukun="5"]') return all.find((c) => c.attrs && c.attrs["data-rukun"] === "5") || null;
        if (sel === "small") return all.find((c) => c.tag === "small") || null;
        if (sel === "b") return all.find((c) => c.tag === "b") || null;
        if (sel === ".mx-ct") return all.find((c) => c.className === "mx-ct") || null;
        return null;
      }
    };
    Object.defineProperty(node, "id", {
      get() { return node._id; },
      set(v) { node._id = v || ""; if (v) els.set(v, node); }
    });
    return node;
  }
  const row = el("div");
  row.id = "bbHomeRow";
  const pillar = el("button");
  pillar.attrs["data-rukun"] = "5";
  pillar.attrs["data-go"] = "umrah";
  const small = el("small");
  small.textContent = "Paket travel";
  pillar.children.push(small);
  small.parent = pillar;
  row.children.push(pillar);
  const view = el("main");
  view.id = "view";
  view.children.push(row);
  row.parent = view;
  els.set("bbHomeRow", row);
  els.set("view", view);
  const scripts = [];
  const links = [];
  const document = {
    readyState: "complete",
    head: { appendChild(node) { if (node.id) els.set(node.id, node); links.push(node.tag + ":" + (node.href || node.id || "")); } },
    getElementById(id) { return els.get(id) || null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement: el,
    addEventListener() {},
    dispatchEvent() {}
  };
  const localStorage = {
    data: {},
    getItem(k) { return Object.prototype.hasOwnProperty.call(this.data, k) ? this.data[k] : null; },
    setItem(k, v) { this.data[k] = String(v); },
    removeItem(k) { delete this.data[k]; }
  };
  const pending = [];
  const sandbox = {
    document, localStorage, URLSearchParams,
    location: { hash: "#beranda", search: "?flag=manasik", pathname: "/" },
    CustomEvent: class {},
    MutationObserver: class { observe() {} },
    setTimeout(fn, ms) { if ((ms || 0) < 500) pending.push(fn); return pending.length; },
    clearTimeout() {}, setInterval() { return 0; }, clearInterval() {},
    addEventListener() {}, console
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(read("bm-lazy.js"), sandbox, { filename: "bm-lazy.js" });
  for (let i = 0; i < 8; i++) {
    pending.splice(0).forEach((fn) => fn());
    await Promise.resolve();
  }
  const cue = els.get("bmManasikCue");
  assert.ok(cue, "beranda card");
  assert.equal(cue.querySelector("b").textContent, "Best Muslim Manasik");
  assert.match(cue.querySelector("small").textContent, /Rukun 5/);
  assert.equal(cue.querySelector(".mx-ct").textContent, "Baru");
  assert.equal(pillar.querySelector("small").textContent, "Manasik, travel");
  assert.match(pillar.className, /bm-manasik-pillar/);
  assert.equal(scripts.length, 0);
  assert.equal(links.some((h) => /bm-rafiq-manasik\.css/.test(h)), false);
  assert.equal(localStorage.data.bm_rafiq_manasik, "1");
});
