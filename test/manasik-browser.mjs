/**
 * Browser checks for Best Muslim Manasik.
 * Usage: node test/manasik-browser.mjs [smoke|full]
 * smoke: every screen, flag-off, a short stress pass, screenshots.
 * full: smoke plus Beranda timings (main baseline, flag off, flag on, CPU throttle).
 * Does not deploy and does not write outside the repo except artifacts and /tmp.
 */
import { spawn, execSync } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mode = process.argv[2] || "full";
const runs = Number(process.argv[3] || 5);
const port = 8771;
const shotDir = "/opt/cursor/artifacts/manasik";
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

let serveBaseline = false;
const baselineLazy = execSync("git show main:bm-lazy.js", { cwd: root });

function startServer() {
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, "http://127.0.0.1");
    let p = decodeURIComponent(u.pathname);
    if (p === "/") p = "/index.html";
    if (serveBaseline && p === "/bm-lazy.js") {
      res.writeHead(200, { "Content-Type": mime[".js"], "Cache-Control": "no-store" });
      res.end(baselineLazy);
      return;
    }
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
  const debugPort = 9600 + Math.floor(Math.random() * 300);
  const chrome = spawn("/opt/google/chrome/chrome", [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
    "--no-first-run", "--disable-extensions", "--hide-scrollbars",
    "--enable-precise-memory-info",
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
    await client.send("Page.addScriptToEvaluateOnNewDocument", {
      source: "try{localStorage.setItem('rk_lang', JSON.stringify('id'));}catch(e){}"
    }, sessionId);
    await client.send("Network.enable", {}, sessionId);
    await client.send("Runtime.enable", {}, sessionId);
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 390, height: 844, deviceScaleFactor: 2, mobile: true
    }, sessionId);
    const logs = [];
    client.on((m) => {
      if (m.sessionId !== sessionId) return;
      if (m.method === "Runtime.exceptionThrown") logs.push(String(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") {
        logs.push(m.params.args.map((a) => a.value || a.description).join(" "));
      }
    });
    const out = await fn({ client, sessionId, events, logs });
    try { client.ws.close(); } catch {}
    chrome.kill("SIGKILL");
    await new Promise((r) => setTimeout(r, 200));
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
    return out;
  } catch (e) {
    try { chrome.kill("SIGKILL"); } catch {}
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
    throw e;
  }
}

async function evalJson(client, sessionId, expression) {
  const res = await client.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId);
  if (res.exceptionDetails) throw new Error(JSON.stringify(res.exceptionDetails).slice(0, 800));
  return JSON.parse(res.result.value);
}

async function shot(client, sessionId, name) {
  const pic = await client.send("Page.captureScreenshot", { format: "png" }, sessionId);
  const file = path.join(shotDir, name + ".png");
  fs.writeFileSync(file, Buffer.from(pic.data, "base64"));
  return file;
}

async function openUrl(client, sessionId, events, url) {
  const before = events.length;
  await client.send("Page.navigate", { url }, sessionId);
  await waitFor(events, (e) => e.method === "Page.loadEventFired" && e.sessionId === sessionId && events.indexOf(e) >= before, 20000);
  await evalJson(client, sessionId, `(() => { const s = document.getElementById("v2Splash"); if (s) s.click(); return "1"; })()`);
  await new Promise((r) => setTimeout(r, 500));
}

function snapExpr(extra) {
  return `(() => {
    const page = document.querySelector(".page.on");
    const view = document.getElementById("view");
    const man = document.getElementById("page-manasik");
    const txt = (man && man.classList.contains("on") ? man.innerText : (page ? page.innerText : "")).replace(/\\s+/g, " ").slice(0, 500);
    const heap = performance.memory ? performance.memory.usedJSHeapSize : 0;
    const wide = view && page ? page.scrollWidth > view.clientWidth + 8 : false;
    return JSON.stringify(Object.assign({
      hash: location.hash,
      page: page ? page.id : "",
      dir: document.documentElement.dir || "",
      pageDir: man ? man.dir : "",
      elder: !!(man && man.classList.contains("rm-elderly")),
      txt,
      heap,
      wide,
      login: !!(window.KUSYU_CONFIG && window.KUSYU_CONFIG.loginEnabled),
      cue: !!document.getElementById("bmManasikCue"),
      pillar: (document.querySelector('#bbHomeRow [data-rukun="5"] small') || {}).textContent || "",
      umrah: !!document.getElementById("page-umrah"),
      hero: !!document.getElementById("v2Start"),
      rukun: document.querySelectorAll("#bbHomeRow [data-rukun]").length
    }, ${extra || "{}"}));
  })()`;
}

const MARK = `document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){window.__BERANDA={t:performance.now(),on:!!document.querySelector("#page-beranda.on"),hero:!!document.getElementById("v2Start")};},0);});`;

function stats(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const avg = s.reduce((a, b) => a + b, 0) / s.length;
  return { n: s.length, min: Math.round(s[0]), median: Math.round(s[Math.floor(s.length / 2)]), avg: Math.round(avg), max: Math.round(s[s.length - 1]) };
}

async function measure(label, searchHash, throttle) {
  serveBaseline = label === "main-baseline";
  return withChrome(async ({ client, sessionId, events }) => {
    await client.send("Page.addScriptToEvaluateOnNewDocument", { source: MARK }, sessionId);
    if (throttle) await client.send("Emulation.setCPUThrottlingRate", { rate: throttle }, sessionId);
    const t0 = Date.now();
    await client.send("Page.navigate", { url: `http://127.0.0.1:${port}/${searchHash}` }, sessionId);
    await waitFor(events, (e) => e.method === "Page.loadEventFired" && e.sessionId === sessionId, 25000);
    await new Promise((r) => setTimeout(r, 120));
    const data = await evalJson(client, sessionId, `(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource").map(r => r.name);
      return JSON.stringify({
        dcl: n.domContentLoadedEventEnd,
        load: n.loadEventEnd,
        beranda: window.__BERANDA,
        wall: ${Date.now()} - ${t0},
        hits: resources.filter(u => /bm-rafiq-manasik|rafiq-core|manasik\\/pack/.test(u)),
        webp: resources.filter(u => /manasik\\/ikon\\/.+\\.webp/.test(u)).length,
        cue: !!document.getElementById("bmManasikCue"),
        login: !!(window.KUSYU_CONFIG && window.KUSYU_CONFIG.loginEnabled)
      });
    })()`);
    data.label = label;
    return data;
  });
}

async function clickSel(client, sessionId, sel) {
  return evalJson(client, sessionId, `(() => {
    const el = document.querySelector(${JSON.stringify(sel)});
    if (!el) return JSON.stringify({ ok: false, sel: ${JSON.stringify(sel)} });
    el.click();
    return JSON.stringify({ ok: true });
  })()`);
}

async function waitPage(client, sessionId, predSrc, ms = 8000) {
  return evalJson(client, sessionId, `new Promise((resolve) => {
    const start = Date.now();
    const tick = () => {
      const man = document.getElementById("page-manasik");
      const txt = man ? man.innerText.toLowerCase() : "";
      const ok = man && man.classList.contains("on") && (${predSrc});
      if (ok) resolve(JSON.stringify({ ok: true, ms: Date.now() - start }));
      else if (Date.now() - start > ${ms}) resolve(JSON.stringify({ ok: false, txt: txt.slice(0, 240), hash: location.hash }));
      else setTimeout(tick, 40);
    };
    tick();
  })`);
}

function row(name, ok, detail) {
  return { name, ok: !!ok, detail: detail || "" };
}

async function suite() {
  const rows = [];
  const shots = [];
  return withChrome(async ({ client, sessionId, events, logs }) => {
    const logAt = () => logs.length;
    const freshLogs = (mark) => logs.slice(mark);

    await openUrl(client, sessionId, events, `http://127.0.0.1:${port}/#beranda`);
    let snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("flag-off beranda", snap.hero && snap.rukun === 5 && !snap.cue && snap.pillar === "Paket travel" && !snap.login, snap.pillar + " cue=" + snap.cue));
    await evalJson(client, sessionId, `(() => { const r = document.getElementById("bbHomeRow"); if (r) r.scrollIntoView({ block: "center" }); return "1"; })()`);
    shots.push(await shot(client, sessionId, "flag-off-beranda"));

    const mark = logAt();
    await evalJson(client, sessionId, `(() => { if (window.go) window.go("jadwal"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 250));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("regression jadwal", snap.page === "page-jadwal" && freshLogs(mark).length === 0, snap.page));

    await evalJson(client, sessionId, `(() => { if (window.go) window.go("quran"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 250));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("regression quran", snap.page === "page-quran", snap.page));

    await evalJson(client, sessionId, `(() => { if (window.go) window.go("umrah"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 300));
    snap = await evalJson(client, sessionId, snapExpr());
    const umrahTxt = await evalJson(client, sessionId, `JSON.stringify(document.getElementById("page-umrah").innerText.slice(0, 180))`);
    rows.push(row("regression #umrah flag-off", snap.page === "page-umrah" && snap.umrah && !snap.login, umrahTxt));
    shots.push(await shot(client, sessionId, "umrah-unchanged"));

    await evalJson(client, sessionId, `(() => { if (window.go) window.go("zakat"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 200));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("regression zakat", snap.page === "page-zakat", snap.page));

    await evalJson(client, sessionId, `(() => { if (window.go) window.go("puasa"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 200));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("regression puasa", snap.page === "page-puasa", snap.page));

    await evalJson(client, sessionId, `(() => { if (window.go) window.go("beranda"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 200));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("regression back to beranda", snap.page === "page-beranda" && snap.hero, snap.page));

    await openUrl(client, sessionId, events, `http://127.0.0.1:${port}/?flag=manasik#beranda`);
    await evalJson(client, sessionId, `new Promise((resolve) => {
      const start = Date.now();
      const tick = () => {
        if (document.getElementById("bmManasikCue") && document.querySelector("#bbHomeRow [data-rukun=\\"5\\"] small")) resolve("1");
        else if (Date.now() - start > 6000) resolve("0");
        else setTimeout(tick, 50);
      };
      tick();
    })`);
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("beranda card + pillar 5", snap.cue && snap.pillar === "Manasik, travel" && snap.rukun === 5 && snap.hero, snap.pillar));
    await evalJson(client, sessionId, `(() => { const r = document.getElementById("bbHomeRow"); if (r) r.scrollIntoView({ block: "center" }); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 150));
    shots.push(await shot(client, sessionId, "01-beranda-pillar"));
    await evalJson(client, sessionId, `(() => { const c = document.getElementById("bmManasikCue"); if (c) c.scrollIntoView({ block: "center" }); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 150));
    shots.push(await shot(client, sessionId, "01-beranda-card"));

    const beforeOpen = logAt();
    await clickSel(client, sessionId, "#bmManasikCue");
    let ready = await waitPage(client, sessionId, 'txt.includes("best muslim manasik") && txt.includes("manasik haji") && txt.includes("paket travel")');
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("hub", ready.ok && snap.txt.includes("Simulasi") && snap.txt.includes("Kuis") && snap.txt.includes("Mode lansia") && freshLogs(beforeOpen).length === 0, ready.ok ? "hub" : ready.txt));
    shots.push(await shot(client, sessionId, "02-hub"));

    await clickSel(client, sessionId, '[data-rm="goto"][data-screen="umrah"]');
    ready = await waitPage(client, sessionId, 'txt.includes("manasik umrah") && txt.includes("thawaf") && txt.includes("tahallul")');
    rows.push(row("umrah steps", ready.ok, ready.ok ? "list" : ready.txt));
    shots.push(await shot(client, sessionId, "03-umrah-steps"));

    await clickSel(client, sessionId, '[data-rm="resume"][data-track="umrah"]');
    ready = await waitPage(client, sessionId, 'txt.includes("thawaf") && txt.includes("ringkasan langkah") && txt.includes("tidak diputar otomatis")');
    rows.push(row("detail audio", ready.ok, ready.ok ? "detail" : ready.txt));
    shots.push(await shot(client, sessionId, "05-detail"));
    await clickSel(client, sessionId, "[data-rm=audio]");
    await new Promise((r) => setTimeout(r, 150));
    const audio = await evalJson(client, sessionId, `JSON.stringify(document.getElementById("page-manasik").innerText.includes("placeholder-tawaf.mp3") && !document.querySelector("#page-manasik audio"))`);
    rows.push(row("audio does not play", audio === true, String(audio)));

    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("manasik umrah")');
    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("haji dan umrah")');

    await clickSel(client, sessionId, '[data-rm="goto"][data-screen="haji"]');
    ready = await waitPage(client, sessionId, 'txt.includes("manasik haji") && txt.includes("wukuf arafah") && txt.includes("mulai dari ihram")');
    rows.push(row("haji steps", ready.ok, ready.ok ? "haji" : ready.txt));
    shots.push(await shot(client, sessionId, "04-haji-steps"));
    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("paket travel")');

    await clickSel(client, sessionId, '[data-rm="goto"][data-screen="sim"]');
    ready = await waitPage(client, sessionId, 'txt.includes("hitung putaran") && txt.includes("dari 7 putaran")');
    rows.push(row("simulasi", ready.ok, ready.ok ? "sim" : ready.txt));
    shots.push(await shot(client, sessionId, "06-simulasi"));
    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("haji dan umrah")');

    await clickSel(client, sessionId, '[data-rm="goto"][data-screen="quiz"]');
    ready = await waitPage(client, sessionId, 'txt.includes("uji pemahaman") && txt.includes("contoh pertanyaan") && txt.includes("soal")');
    const selected = await evalJson(client, sessionId, `JSON.stringify(!!document.querySelector(".mx-opt.sel"))`);
    rows.push(row("kuis", ready.ok && selected === true, ready.ok ? "quiz" : ready.txt));
    shots.push(await shot(client, sessionId, "07-kuis"));

    for (let i = 0; i < 4; i++) {
      await clickSel(client, sessionId, "[data-rm=submit-quiz]");
      await new Promise((r) => setTimeout(r, 320));
    }
    ready = await waitPage(client, sessionId, 'txt.includes("hasil pemahaman")');
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("hasil pra/pasca", snap.txt.includes("Hasil pemahaman") && snap.txt.includes("BM-"), snap.txt.slice(0, 120)));
    shots.push(await shot(client, sessionId, "08-hasil"));
    await clickSel(client, sessionId, "[data-rm=download]");
    await new Promise((r) => setTimeout(r, 200));
    const exported = await evalJson(client, sessionId, `JSON.stringify((document.getElementById("rmQr") || {}).textContent || "")`);
    rows.push(row("ekspor agregat", typeof exported === "string" && exported.startsWith("RM1."), String(exported).slice(0, 24)));

    await clickSel(client, sessionId, '[data-rm="goto"][data-screen="assess"][data-phase="pre"]');
    ready = await waitPage(client, sessionId, 'txt.includes("tes awal") || txt.includes("placeholder")');
    rows.push(row("tes awal", ready.ok, ready.ok ? "pre" : ready.txt));
    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("hasil")');

    await clickSel(client, sessionId, "[data-rm=home]");
    await new Promise((r) => setTimeout(r, 300));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("selesai returns beranda", snap.page === "page-beranda" && snap.cue, snap.page));

    await clickSel(client, sessionId, "#bbHomeRow [data-rukun='5']");
    ready = await waitPage(client, sessionId, 'txt.includes("manasik umrah") || txt.includes("haji dan umrah")');
    rows.push(row("pillar opens hub", ready.ok, ready.ok ? "pillar" : ready.txt));

    await clickSel(client, sessionId, '[data-rm="goto"][data-screen="umrah"]');
    await waitPage(client, sessionId, 'txt.includes("thawaf")');
    await clickSel(client, sessionId, '[data-rm="step"][data-i="2"]');
    await waitPage(client, sessionId, 'txt.includes("sa")');
    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("manasik umrah")');
    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("mode lansia")');
    await clickSel(client, sessionId, '[data-rm="elderly"][data-open="1"]');
    ready = await waitPage(client, sessionId, 'txt.includes("mode lansia aktif")');
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("mode lansia", ready.ok && snap.elder, ready.ok ? snap.txt.slice(0, 80) : ready.txt));
    shots.push(await shot(client, sessionId, "09-lansia"));
    await clickSel(client, sessionId, "[data-rm=font][data-d='1']");
    await clickSel(client, sessionId, "[data-rm=font][data-d='1']");
    snap = await evalJson(client, sessionId, `JSON.stringify(document.getElementById("page-manasik").className)`);
    rows.push(row("lansia font larger", String(snap).includes("rm-zoom-2"), String(snap)));

    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("manasik umrah") || txt.includes("thawaf")');
    await clickSel(client, sessionId, "[data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("haji dan umrah")');
    await evalJson(client, sessionId, `(() => { if (window.I18N && I18N.set) I18N.set("ar"); return "1"; })()`);
    await clickSel(client, sessionId, '[data-rm="lang"][data-lang="ar"]');
    await new Promise((r) => setTimeout(r, 200));
    await clickSel(client, sessionId, '[data-rm="goto"][data-screen="umrah"]');
    ready = await waitPage(client, sessionId, 'txt.includes("مناسك العمرة") && txt.includes("الطواف")');
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("arab rtl", ready.ok && (snap.dir === "rtl" || snap.pageDir === "rtl"), snap.dir + "/" + snap.pageDir));
    shots.push(await shot(client, sessionId, "10-arab-rtl"));
    await clickSel(client, sessionId, "#page-manasik [data-rm=back]");
    await waitPage(client, sessionId, 'txt.includes("باقات") || txt.includes("paket") || txt.includes("الحج")');
    await clickSel(client, sessionId, '#page-manasik [data-rm="lang"][data-lang="id"]');
    await evalJson(client, sessionId, `(() => { if (window.I18N && I18N.set) I18N.set("id"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 250));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("back to indonesian", snap.pageDir === "ltr" && snap.txt.toLowerCase().includes("manasik"), snap.pageDir + " " + snap.txt.slice(0, 80)));
    const travel = await clickSel(client, sessionId, '#page-manasik [data-go="umrah"]');
    await new Promise((r) => setTimeout(r, 350));
    snap = await evalJson(client, sessionId, snapExpr());
    rows.push(row("paket travel opens #umrah", travel.ok && snap.page === "page-umrah", snap.page));
    shots.push(await shot(client, sessionId, "umrah-from-hub"));

    await evalJson(client, sessionId, `(() => { if (window.go) window.go("manasik"); return "1"; })()`);
    await waitPage(client, sessionId, 'txt.includes("Haji") || txt.includes("الحج")');
    const heap0 = (await evalJson(client, sessionId, snapExpr())).heap;
    const stressMark = logAt();
    const stress = await evalJson(client, sessionId, `new Promise(async (resolve) => {
      const errors = [];
      const click = (sel) => { const el = document.querySelector(sel); if (!el) { errors.push("missing "+sel); return false; } el.click(); return true; };
      const pause = (ms) => new Promise((r) => setTimeout(r, ms));
      try {
        for (let i = 0; i < 8; i++) {
          click("#bmManasikCue") || click('[data-rukun="5"]');
          await pause(60);
          click("[data-rm=back]");
          await pause(60);
        }
        if (window.go) window.go("manasik");
        await pause(80);
        for (let i = 0; i < 6; i++) {
          click('[data-rm="goto"][data-screen="quiz"]');
          await pause(40);
          click(".mx-opt");
          click("[data-rm=submit-quiz]");
          await pause(40);
          click("[data-rm=back]");
          await pause(30);
        }
        for (let i = 0; i < 8; i++) {
          click('[data-rm="goto"][data-screen="sim"]');
          await pause(30);
          click("[data-rm=sim-next]");
          click("[data-rm=sim-reset]");
          await pause(30);
          click("[data-rm=back]");
        }
        for (let i = 0; i < 6; i++) {
          click('[data-rm="lang"][data-lang="ar"]');
          await pause(20);
          click('[data-rm="lang"][data-lang="id"]');
          await pause(20);
        }
        click("#bmManasikCue");
        await pause(180);
        if (!click('#page-manasik [data-rm="goto"][data-screen="quiz"]')) {
          click("#page-manasik [data-rm=back]");
          await pause(80);
          click('#page-manasik [data-rm="goto"][data-screen="quiz"]');
        }
        await pause(80);
        for (let i = 0; i < 5; i++) {
          if (!document.querySelector("#page-manasik [data-rm=submit-quiz]")) break;
          click("#page-manasik [data-rm=submit-quiz]");
          await pause(320);
        }
        for (let i = 0; i < 3; i++) {
          if (!document.querySelector("#page-manasik [data-rm=download]")) break;
          click("#page-manasik [data-rm=download]");
          await pause(100);
        }
      } catch (e) { errors.push(String(e)); }
      const man = document.getElementById("page-manasik");
      const view = document.getElementById("view");
      resolve(JSON.stringify({
        errors,
        page: man && man.classList.contains("on") ? "manasik" : (document.querySelector(".page.on") || {}).id,
        sample: man ? man.innerText.replace(/\s+/g, " ").slice(0, 140) : "",
        wide: !!(view && man && man.scrollWidth > view.clientWidth + 8),
        heap: performance.memory ? performance.memory.usedJSHeapSize : 0
      }));
    })`);
    const stressLogs = freshLogs(stressMark);
    rows.push(row("stress rapid nav/quiz/sim/lang/elder/export", stress.errors.length === 0 && stressLogs.length === 0 && !stress.wide, JSON.stringify({ errors: stress.errors, logs: stressLogs.slice(0, 3), wide: stress.wide, heap0, heap1: stress.heap, sample: stress.sample })));

    await client.send("Emulation.setCPUThrottlingRate", { rate: 6 }, sessionId);
    await client.send("Network.emulateNetworkConditions", {
      offline: false, latency: 250, downloadThroughput: 48 * 1024, uploadThroughput: 24 * 1024
    }, sessionId);
    const slowMark = logAt();
    const tSlow = Date.now();
    await evalJson(client, sessionId, `(() => { if (window.go) window.go("beranda"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 200));
    await clickSel(client, sessionId, "#bmManasikCue");
    ready = await waitPage(client, sessionId, 'txt.includes("manasik") || txt.includes("مناسك")', 12000);
    const slowMs = Date.now() - tSlow;
    rows.push(row("stress cpu6x + slow network reopen", ready.ok && freshLogs(slowMark).length === 0, slowMs + "ms"));
    await client.send("Emulation.setCPUThrottlingRate", { rate: 1 }, sessionId);
    await client.send("Network.emulateNetworkConditions", {
      offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1
    }, sessionId);

    return { rows, shots, logs };
  });
}

const server = await startServer();
const report = { when: new Date().toISOString(), mode, samples: {}, suite: null };
try {
  if (mode !== "smoke") {
    const specs = [
      ["main-baseline", "#beranda", 0],
      ["flag-off", "#beranda", 0],
      ["flag-on", "?flag=manasik#beranda", 0],
      ["flag-on-cpu4", "?flag=manasik#beranda", 4]
    ];
    for (const [label, hash, throttle] of specs) {
      const rows = [];
      for (let i = 0; i < runs; i++) {
        const rowM = await measure(label, hash, throttle);
        rows.push(rowM);
        console.log(label, i + 1, JSON.stringify({
          ready: rowM.beranda && Math.round(rowM.beranda.t),
          dcl: Math.round(rowM.dcl),
          hits: rowM.hits,
          webp: rowM.webp,
          cue: rowM.cue
        }));
      }
      report.samples[label] = {
        berandaReady: stats(rows.map((r) => r.beranda.t)),
        dcl: stats(rows.map((r) => r.dcl)),
        load: stats(rows.map((r) => r.load)),
        allBerandaOn: rows.every((r) => r.beranda && r.beranda.on && r.beranda.hero),
        anyModuleRequest: rows.some((r) => r.hits.length),
        anyCue: rows.some((r) => r.cue),
        loginEnabled: rows.some((r) => r.login)
      };
    }
  }
  serveBaseline = false;
  report.suite = await suite();
  report.suite.logs = report.suite.logs.slice(0, 20);
} finally {
  server.close();
}
const out = "/tmp/bm-manasik-browser.json";
fs.writeFileSync(out, JSON.stringify(report, null, 2));
const failed = (report.suite && report.suite.rows || []).filter((r) => !r.ok);
console.log("FAILS", failed.length);
for (const f of failed) console.log("FAIL", f.name, f.detail);
console.log("SHOTS", (report.suite && report.suite.shots || []).join("\n"));
if (report.samples) {
  for (const [k, v] of Object.entries(report.samples)) {
    console.log("TIME", k, JSON.stringify(v.berandaReady), "module", v.anyModuleRequest, "cue", v.anyCue);
  }
}
if (failed.length) process.exitCode = 1;
