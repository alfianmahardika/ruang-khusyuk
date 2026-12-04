/**
 * Headless Beranda timing and a short Rafiq Manasik click-through.
 * Usage: node test/beranda-load.mjs [runs]
 * Does not change the app. Prints JSON and writes shots under /tmp/bm-rafiq-shots.
 */
import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const runs = Number(process.argv[2] || 5);
const port = 8766;
const shotDir = "/tmp/bm-rafiq-shots";
fs.mkdirSync(shotDir, { recursive: true });

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon"
};

function startServer() {
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, "http://127.0.0.1");
    let p = decodeURIComponent(u.pathname);
    if (p === "/") p = "/index.html";
    const file = path.normalize(path.join(root, p));
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end("no"); return; }
      res.writeHead(200, {
        "Content-Type": mime[path.extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      res.end(buf);
    });
  });
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}

function cdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  const listeners = [];
  const opened = new Promise((res, rej) => {
    ws.addEventListener("open", () => res());
    ws.addEventListener("error", (e) => rej(e.error || e));
  });
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) p.reject(new Error(JSON.stringify(msg.error)));
      else p.resolve(msg.result);
    } else if (msg.method) listeners.forEach((fn) => fn(msg));
  });
  return {
    ws,
    opened,
    on(fn) { listeners.push(fn); },
    send(method, params, sessionId) {
      const id = ++seq;
      return opened.then(() => new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        const payload = { id, method, params: params || {} };
        if (sessionId) payload.sessionId = sessionId;
        ws.send(JSON.stringify(payload));
      }));
    }
  };
}

function waitFor(events, pred, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout " + pred)), ms);
    const iv = setInterval(() => {
      const hit = events.find(pred);
      if (hit) { clearTimeout(t); clearInterval(iv); resolve(hit); }
    }, 25);
  });
}

async function withChrome(fn) {
  const userDir = fs.mkdtempSync("/tmp/bm-chrome-");
  const debugPort = 9400 + Math.floor(Math.random() * 400);
  const chrome = spawn("/opt/google/chrome/chrome", [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
    "--no-first-run", "--disable-extensions", "--hide-scrollbars",
    "--window-size=390,844",
    `--user-data-dir=${userDir}`,
    `--remote-debugging-port=${debugPort}`,
    "about:blank"
  ], { stdio: "ignore" });
  try {
    let ver;
    for (let i = 0; i < 50; i++) {
      try {
        ver = await fetch(`http://127.0.0.1:${debugPort}/json/version`).then((r) => r.json());
        break;
      } catch { await new Promise((r) => setTimeout(r, 100)); }
    }
    if (!ver) throw new Error("chrome debug not up");
    const client = cdpClient(ver.webSocketDebuggerUrl);
    const events = [];
    client.on((m) => events.push(m));
    await client.opened;
    const { targetId } = await client.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await client.send("Target.attachToTarget", { targetId, flatten: true });
    await client.send("Page.enable", {}, sessionId);
    await client.send("Network.enable", {}, sessionId);
    await client.send("Runtime.enable", {}, sessionId);
    const reqs = [];
    const logs = [];
    client.on((m) => {
      if (m.sessionId !== sessionId) return;
      if (m.method === "Network.requestWillBeSent") reqs.push(m.params.request.url);
      if (m.method === "Runtime.exceptionThrown") logs.push(String(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") {
        logs.push(m.params.args.map((a) => a.value || a.description).join(" "));
      }
    });
    const out = await fn({ client, sessionId, events, reqs, logs });
    try { client.ws.close(); } catch {}
    chrome.kill("SIGKILL");
    fs.rmSync(userDir, { recursive: true, force: true });
    return out;
  } catch (e) {
    chrome.kill("SIGKILL");
    fs.rmSync(userDir, { recursive: true, force: true });
    throw e;
  }
}

async function evalJson(client, sessionId, expression) {
  const res = await client.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId);
  if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails));
  return JSON.parse(res.result.value);
}

async function shot(client, sessionId, name) {
  const pic = await client.send("Page.captureScreenshot", { format: "png" }, sessionId);
  const file = path.join(shotDir, name + ".png");
  fs.writeFileSync(file, Buffer.from(pic.data, "base64"));
  return file;
}

const MARK = `document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){window.__BERANDA={t:performance.now(),on:!!document.querySelector("#page-beranda.on"),hero:!!document.getElementById("v2Start")};},0);});`;

async function measure(label, searchHash) {
  return withChrome(async ({ client, sessionId, events, reqs }) => {
    await client.send("Page.addScriptToEvaluateOnNewDocument", { source: MARK }, sessionId);
    await client.send("Page.navigate", { url: `http://127.0.0.1:${port}/${searchHash}` }, sessionId);
    await waitFor(events, (e) => e.method === "Page.loadEventFired" && e.sessionId === sessionId, 20000);
    await new Promise((r) => setTimeout(r, 100));
    const data = await evalJson(client, sessionId, `(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource").map(r => r.name);
      return JSON.stringify({
        dcl: n.domContentLoadedEventEnd,
        load: n.loadEventEnd,
        beranda: window.__BERANDA,
        hash: location.hash,
        manasikPage: !!document.getElementById("page-manasik"),
        devTile: !!document.querySelector("[data-rafiq-dev]"),
        umrah: !!document.getElementById("page-umrah"),
        login: !!(window.KUSYU_CONFIG && window.KUSYU_CONFIG.loginEnabled),
        hits: resources.filter(u => /bm-rafiq-manasik|rafiq-core|manasik\\/pack/.test(u))
      });
    })()`);
    data.reqHits = reqs.filter((u) => /bm-rafiq-manasik|rafiq-core|manasik\/pack/.test(u));
    data.label = label;
    return data;
  });
}

function stats(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const avg = s.reduce((a, b) => a + b, 0) / s.length;
  return { n: s.length, min: Math.round(s[0]), median: Math.round(s[Math.floor(s.length / 2)]), avg: Math.round(avg), max: Math.round(s[s.length - 1]) };
}

async function clickThrough() {
  return withChrome(async ({ client, sessionId, events, reqs, logs }) => {
    await client.send("Page.navigate", { url: `http://127.0.0.1:${port}/?flag=manasik#manasik` }, sessionId);
    await waitFor(events, (e) => e.method === "Page.loadEventFired" && e.sessionId === sessionId, 20000);
    const ready = await evalJson(client, sessionId, `new Promise((resolve) => {
      const start = Date.now();
      const tick = () => {
        const sec = document.getElementById("page-manasik");
        const txt = sec ? sec.innerText : "";
        if (sec && sec.classList.contains("on") && txt.includes("PLACEHOLDER") && txt.includes("Materi")) resolve(JSON.stringify({ ok: true, ms: Date.now() - start, dir: sec.dir }));
        else if (Date.now() - start > 8000) resolve(JSON.stringify({ ok: false, txt: txt.slice(0, 400), hash: location.hash }));
        else setTimeout(tick, 50);
      };
      tick();
    })`);
    if (!ready.ok) return { ready, logs, reqs: reqs.filter((u) => /manasik|rafiq/.test(u)) };
    await evalJson(client, sessionId, `(() => { const s = document.getElementById("v2Splash"); if (s) s.click(); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 900));
    const startShot = await shot(client, sessionId, "01-start-id");
    const flow = await evalJson(client, sessionId, `(() => {
      const click = (sel, pred) => {
        const nodes = [...document.querySelectorAll(sel)];
        const el = pred ? nodes.find(pred) : nodes[0];
        if (!el) return "missing " + sel;
        el.click();
        return "ok";
      };
      const clickFresh = (sel) => {
        for (let i = 0; i < 12; i++) {
          const el = [...document.querySelectorAll(sel)].find((b) => !b.classList.contains("on"));
          if (!el) return i;
          el.click();
        }
        return -1;
      };
      const external = document.querySelector("[data-rm=external]");
      const externalDisabled = !!(external && external.disabled && !external.getAttribute("href"));
      click("[data-rm=goto]", (b) => b.dataset.screen === "materi");
      click("[data-rm=step]");
      const detail = document.getElementById("page-manasik").innerText;
      click("[data-rm=audio]");
      const audio = document.getElementById("page-manasik").innerText.includes("placeholder-ihram.mp3");
      click("[data-rm=back]");
      click("[data-rm=back]");
      click("[data-rm=lang]", (b) => b.dataset.lang === "ar");
      const ar = document.getElementById("page-manasik");
      const arabic = ar.dir === "rtl" && ar.lang === "ar" && ar.innerText.includes("المادة");
      click("[data-rm=elderly]");
      const elder = ar.classList.contains("rm-elderly");
      click("[data-rm=goto]", (b) => b.dataset.screen === "quiz");
      clickFresh('#page-manasik [data-rm=choice][data-choice="a"]');
      click("[data-rm=submit-quiz]");
      const quiz = /3/.test(document.getElementById("page-manasik").innerText);
      click("[data-rm=back]");
      click("[data-rm=goto]", (b) => b.dataset.phase === "pre");
      clickFresh('#page-manasik [data-rm=choice][data-choice="b"]');
      click('[data-rm=conf][data-n="4"]');
      click("[data-rm=submit-assess]");
      const lockedText = document.getElementById("page-manasik").innerText;
      click("[data-rm=submit-assess]");
      const still = document.getElementById("page-manasik").innerText.includes("1");
      click("[data-rm=back]");
      click("[data-rm=goto]", (b) => b.dataset.screen === "recite");
      const recite = document.getElementById("page-manasik").innerText;
      click("[data-rm=repeat]");
      const repeated = document.getElementById("page-manasik").innerText.length > recite.length;
      const asrBtn = !!document.querySelector("[data-rm=asr]");
      click("[data-rm=back]");
      click("[data-rm=goto]", (b) => b.dataset.screen === "export");
      const exp = document.getElementById("page-manasik").innerText;
      if (window.go) window.go("umrah");
      const umrahOn = document.getElementById("page-umrah").classList.contains("on");
      const manasikOff = !document.getElementById("page-manasik").classList.contains("on");
      return JSON.stringify({
        detailHasPlaceholder: detail.includes("PLACEHOLDER"),
        detailEmpty: detail.includes("kosong") || detail.includes("فارغ"),
        audio, arabic, elder, quiz, still, repeated, asrBtn,
        exportHasQr: exp.includes("RM1."),
        exportNotPublishable: exp.includes("10"),
        externalDisabled,
        umrahOn, manasikOff,
        login: window.KUSYU_CONFIG.loginEnabled
      });
    })()`);
    console.log("FLOW", JSON.stringify(flow));
    const umrahShot = await shot(client, sessionId, "02-umrah");
    await evalJson(client, sessionId, `(() => {
      if (window.go) window.go("manasik");
      for (let i = 0; i < 4; i++) {
        if (document.querySelector("[data-rm=lang]")) break;
        const back = document.querySelector("[data-rm=back]");
        if (back) back.click();
      }
      const lang = document.querySelector("[data-rm=lang][data-lang=ar]");
      if (lang) lang.click();
      const sec = document.getElementById("page-manasik");
      if (sec && !sec.classList.contains("rm-elderly")) {
        const elder = document.querySelector("[data-rm=elderly]");
        if (elder) elder.click();
      }
      return "1";
    })()`);
    const elderShot = await shot(client, sessionId, "03-elderly-ar");
    await evalJson(client, sessionId, `(() => {
      const btn = document.querySelector("[data-rm=goto][data-screen=export]");
      if (btn) btn.click();
      return "1";
    })()`);
    const exportShot = await shot(client, sessionId, "04-export");
    const foreign = [...new Set(reqs.map((u) => { try { return new URL(u).host; } catch { return u; } }).filter((h) => h && h !== "127.0.0.1"))];
    return { ready, flow, shots: [startShot, umrahShot, elderShot, exportShot], logs, foreign, manasikReqs: reqs.filter((u) => /bm-rafiq-manasik|rafiq-core|manasik\/pack/.test(u)) };
  });
}

const server = await startServer();
const report = { when: new Date().toISOString(), samples: {} };
const flowOnly = process.argv[2] === "flow";
try {
  if (!flowOnly) for (const spec of [["flag-off", "#beranda"], ["flag-on-beranda", "?flag=manasik#beranda"]]) {
    const rows = [];
    for (let i = 0; i < runs; i++) {
      const row = await measure(spec[0], spec[1]);
      rows.push(row);
      console.log(spec[0], i + 1, JSON.stringify({ dcl: Math.round(row.dcl), load: Math.round(row.load), ready: row.beranda && Math.round(row.beranda.t), hits: row.reqHits, tile: row.devTile, page: row.manasikPage }));
    }
    report.samples[spec[0]] = {
      dcl: stats(rows.map((r) => r.dcl)),
      load: stats(rows.map((r) => r.load)),
      berandaReady: stats(rows.map((r) => r.beranda.t)),
      allBerandaOn: rows.every((r) => r.beranda.on && r.beranda.hero),
      anyModuleRequest: rows.some((r) => r.reqHits.length || r.hits.length),
      anyManasikPage: rows.some((r) => r.manasikPage),
      anyDevTile: rows.some((r) => r.devTile),
      umrahPresent: rows.every((r) => r.umrah),
      loginEnabled: rows.some((r) => r.login)
    };
  }
  report.flow = await clickThrough();
} finally {
  server.close();
}
fs.writeFileSync("/tmp/bm-rafiq-report.json", JSON.stringify(report, null, 2));
console.log("REPORT " + JSON.stringify(report, null, 2));
