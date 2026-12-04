/**
 * Smoke, regression, stress, and Beranda timing for Best Muslim Manasik.
 * node test/manasik-qa.mjs
 */
import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = 8771;
const shotDir = "/tmp/bm-manasik-shots";
fs.mkdirSync(shotDir, { recursive: true });

const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".ico": "image/x-icon" };

function startServer(root) {
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, "http://127.0.0.1");
    let p = decodeURIComponent(u.pathname);
    if (p === "/") p = "/index.html";
    const file = path.normalize(path.join(root, p));
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end("no"); return; }
      res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
      res.end(buf);
    });
  });
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  const listeners = [];
  const opened = new Promise((res, rej) => { ws.addEventListener("open", () => res()); ws.addEventListener("error", (e) => rej(e.error || e)); });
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
    ws, opened,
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
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    const iv = setInterval(() => {
      const hit = events.find(pred);
      if (hit) { clearTimeout(t); clearInterval(iv); resolve(hit); }
    }, 20);
  });
}

async function withChrome(root, fn, opts = {}) {
  const userDir = fs.mkdtempSync("/tmp/bm-chrome-");
  const debugPort = 9600 + Math.floor(Math.random() * 300);
  const chrome = spawn("/opt/google/chrome/chrome", [
    "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
    "--no-first-run", "--disable-extensions", "--hide-scrollbars",
    "--window-size=412,844", `--user-data-dir=${userDir}`, `--remote-debugging-port=${debugPort}`, "about:blank"
  ], { stdio: "ignore" });
  try {
    let ver;
    for (let i = 0; i < 50; i++) {
      try { ver = await fetch(`http://127.0.0.1:${debugPort}/json/version`).then((r) => r.json()); break; }
      catch { await new Promise((r) => setTimeout(r, 80)); }
    }
    if (!ver) throw new Error("chrome");
    const client = cdp(ver.webSocketDebuggerUrl);
    const events = [];
    const reqs = [];
    const logs = [];
    client.on((m) => events.push(m));
    await client.opened;
    const { targetId } = await client.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await client.send("Target.attachToTarget", { targetId, flatten: true });
    await client.send("Page.enable", {}, sessionId);
    await client.send("Network.enable", {}, sessionId);
    await client.send("Runtime.enable", {}, sessionId);
    if (opts.cpu) await client.send("Emulation.setCPUThrottlingRate", { rate: opts.cpu }, sessionId);
    client.on((m) => {
      if (m.sessionId !== sessionId) return;
      if (m.method === "Network.requestWillBeSent") reqs.push(m.params.request.url);
      if (m.method === "Runtime.exceptionThrown") logs.push(String(m.params.exceptionDetails.text || m.params.exceptionDetails.exception?.description || "exception"));
    });
    const out = await fn({ client, sessionId, events, reqs, logs, root });
    try { client.ws.close(); } catch {}
    chrome.kill("SIGKILL");
    await new Promise((r) => setTimeout(r, 200));
    await fs.promises.rm(userDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }).catch(() => {});
    return out;
  } catch (e) {
    chrome.kill("SIGKILL");
    await new Promise((r) => setTimeout(r, 200));
    await fs.promises.rm(userDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }).catch(() => {});
    throw e;
  }
}

async function evalJson(client, sessionId, expression) {
  const res = await client.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId);
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || "eval");
  return JSON.parse(res.result.value);
}

async function shot(client, sessionId, name) {
  await evalJson(client, sessionId, `(() => { const s=document.getElementById("v2Splash"); if(s) s.click(); return "1"; })()`);
  await new Promise((r) => setTimeout(r, 800));
  const pic = await client.send("Page.captureScreenshot", { format: "png" }, sessionId);
  const file = path.join(shotDir, name + ".png");
  fs.writeFileSync(file, Buffer.from(pic.data, "base64"));
  return file;
}

async function goto(client, sessionId, events, url) {
  const before = events.length;
  await client.send("Page.navigate", { url }, sessionId);
  await waitFor(events, (e, i) => i >= before && e.method === "Page.loadEventFired" && e.sessionId === sessionId, 20000);
  await new Promise((r) => setTimeout(r, 120));
}

function stats(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return { n: s.length, min: Math.round(s[0]), median: Math.round(s[Math.floor(s.length / 2)]), avg: Math.round(s.reduce((a, b) => a + b, 0) / s.length), max: Math.round(s[s.length - 1]) };
}

const MARK = `document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){window.__BERANDA={t:performance.now(),on:!!document.querySelector("#page-beranda.on"),hero:!!document.getElementById("v2Start")||!!document.querySelector("[data-rukun='1']")};},0);});`;

async function measure(root, search, cpu) {
  return withChrome(root, async ({ client, sessionId, events, reqs }) => {
    await client.send("Page.addScriptToEvaluateOnNewDocument", { source: MARK }, sessionId);
    await goto(client, sessionId, events, `http://127.0.0.1:${port}/${search}`);
    const data = await evalJson(client, sessionId, `(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource").map(r => r.name);
      return JSON.stringify({
        dcl: n.domContentLoadedEventEnd, load: n.loadEventEnd,
        ready: (window.__BERANDA && window.__BERANDA.t) || n.domContentLoadedEventEnd,
        on: !!(window.__BERANDA && window.__BERANDA.on),
        hits: resources.filter(u => /bm-rafiq-manasik\\.js|rafiq-core|pack-placeholder/.test(u))
      });
    })()`);
    data.reqHits = reqs.filter((u) => /bm-rafiq-manasik\.js|rafiq-core|pack-placeholder/.test(u));
    return data;
  }, { cpu });
}

async function samples(root, search, cpu, n) {
  const rows = [];
  for (let i = 0; i < n; i++) rows.push(await measure(root, search, cpu));
  return {
    ready: stats(rows.map((r) => r.ready)),
    dcl: stats(rows.map((r) => r.dcl)),
    load: stats(rows.map((r) => r.load)),
    allOn: rows.every((r) => r.on),
    anyModule: rows.some((r) => r.reqHits.length || r.hits.length)
  };
}

const server = await startServer(here);
const report = { shots: [], rows: [] };
try {
  const mainDir = "/tmp/bm-main-work";
  if (!fs.existsSync(mainDir)) {
    await new Promise((resolve, reject) => {
      const p = spawn("git", ["worktree", "add", "--detach", mainDir, "origin/main"], { cwd: here, stdio: "inherit" });
      p.on("exit", (c) => c === 0 ? resolve() : reject(new Error("worktree")));
    });
  }
  const mainServerPort = 8772;
  const mainServer = await new Promise((resolve) => {
    const s = http.createServer((req, res) => {
      const u = new URL(req.url, "http://127.0.0.1");
      let pth = decodeURIComponent(u.pathname);
      if (pth === "/") pth = "/index.html";
      const file = path.normalize(path.join(mainDir, pth));
      if (!file.startsWith(mainDir)) { res.writeHead(403); res.end(); return; }
      fs.readFile(file, (err, buf) => {
        if (err) { res.writeHead(404); res.end("no"); return; }
        res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
        res.end(buf);
      });
    });
    s.listen(mainServerPort, "127.0.0.1", () => resolve(s));
  });
  const oldPort = port;
  // measure main by temporarily navigating absolute URLs inside a custom loop
  async function measureAbs(url, cpu) {
    return withChrome(here, async ({ client, sessionId, events, reqs }) => {
      await client.send("Page.addScriptToEvaluateOnNewDocument", { source: MARK }, sessionId);
      await goto(client, sessionId, events, url);
      const data = await evalJson(client, sessionId, `(() => {
        const n = performance.getEntriesByType("navigation")[0];
        return JSON.stringify({ ready: (window.__BERANDA && window.__BERANDA.t) || n.domContentLoadedEventEnd, on: !!(window.__BERANDA && window.__BERANDA.on), dcl: n.domContentLoadedEventEnd, load: n.loadEventEnd });
      })()`);
      data.reqHits = reqs.filter((u) => /bm-rafiq-manasik\.js|rafiq-core/.test(u));
      return data;
    }, { cpu });
  }
  async function pack(label, url, cpu) {
    const rows = [];
    for (let i = 0; i < 5; i++) rows.push(await measureAbs(url, cpu));
    report[label] = {
      ready: stats(rows.map((r) => r.ready)),
      dcl: stats(rows.map((r) => r.dcl)),
      load: stats(rows.map((r) => r.load)),
      allOn: rows.every((r) => r.on),
      anyModule: rows.some((r) => r.reqHits.length)
    };
    console.log(label, JSON.stringify(report[label]));
  }
  if (process.env.SKIP_TIME === "1") {
    mainServer.close();
  } else {
  await pack("baselineMain", `http://127.0.0.1:${mainServerPort}/#beranda`, 1);
  await pack("flagOff", `http://127.0.0.1:${oldPort}/#beranda`, 1);
  await pack("flagOn", `http://127.0.0.1:${oldPort}/?flag=manasik#beranda`, 1);
  await pack("flagOnCpu4", `http://127.0.0.1:${oldPort}/?flag=manasik#beranda`, 4);
  await pack("flagOnCpu6", `http://127.0.0.1:${oldPort}/?flag=manasik#beranda`, 6);
  mainServer.close();
  }

  report.smoke = await withChrome(here, async ({ client, sessionId, events, reqs, logs }) => {
    await goto(client, sessionId, events, `http://127.0.0.1:${port}/?flag=manasik#beranda`);
    await evalJson(client, sessionId, `new Promise((res)=>{const t=Date.now();const tick=()=>{if(document.getElementById("bmManasikCard")||Date.now()-t>4000) res("1"); else setTimeout(tick,40);};tick();})`);
    const home = await evalJson(client, sessionId, `(() => {
      const p5 = document.querySelector('[data-rukun="5"]');
      const card = document.getElementById("bmManasikCard");
      return JSON.stringify({
        sub: p5 && p5.querySelector("small") && p5.querySelector("small").textContent,
        go: p5 && p5.getAttribute("data-go"),
        card: card && card.innerText,
        syahadah: !!document.querySelector('[data-rukun="1"]'),
        login: window.KUSYU_CONFIG && window.KUSYU_CONFIG.loginEnabled
      });
    })()`);
    await shot(client, sessionId, "beranda-flag-on");
    await shot(client, sessionId, "pillar-5");
    await evalJson(client, sessionId, `(() => { document.querySelector('[data-rukun="5"]').click(); return "1"; })()`);
    await evalJson(client, sessionId, `new Promise((res)=>{const t=Date.now();const tick=()=>{const s=document.getElementById("page-manasik"); if(s&&s.classList.contains("on")&&s.innerText.includes("Manasik Haji")) res("1"); else if(Date.now()-t>6000) res("0"); else setTimeout(tick,40);};tick();})`);
    await shot(client, sessionId, "02-hub");
    await evalJson(client, sessionId, `(() => { document.querySelector('[data-mx=track][data-track=umrah]').click(); return "1"; })()`);
    await shot(client, sessionId, "03-umrah-list");
    await evalJson(client, sessionId, `(() => { const b=document.querySelector('[data-mx=step][data-i="1"]'); if(b) b.click(); return "1"; })()`);
    await shot(client, sessionId, "05-detail");
    await evalJson(client, sessionId, `(() => { document.querySelector('[data-mx=audio]').click(); return "1"; })()`);
    const audio = await evalJson(client, sessionId, `JSON.stringify({ note: document.getElementById("page-manasik").innerText.includes("belum disertakan"), mp3: performance.getEntriesByType("resource").some(r=>/\\.mp3/.test(r.name)) })`);
    await evalJson(client, sessionId, `(() => { const c=(s)=>{const e=document.querySelector(s); if(e) e.click();}; c('[data-mx=go][data-screen=list]'); c('[data-mx=go][data-screen=hub]'); c('[data-mx=track][data-track=haji]'); return "1"; })()`);
    await shot(client, sessionId, "04-haji-list");
    await evalJson(client, sessionId, `(() => { const c=(s)=>{const e=document.querySelector(s); if(e) e.click();}; c('[data-mx=go][data-screen=hub]'); c('[data-mx=go][data-screen=sim]'); return "1"; })()`);
    await shot(client, sessionId, "06-sim");
    await evalJson(client, sessionId, `(() => { const c=(s)=>{const e=document.querySelector(s); if(e) e.click();}; c('[data-mx=go][data-screen=hub]'); c('[data-mx=go][data-screen=quiz]'); return "1"; })()`);
    await shot(client, sessionId, "07-quiz");
    await evalJson(client, sessionId, `(() => { for(let i=0;i<6;i++){ const b=document.querySelector('[data-mx=check]'); if(b) b.click(); } return "1"; })()`);
    await shot(client, sessionId, "08-result");
    await evalJson(client, sessionId, `(() => { const b=document.querySelector('[data-mx=export]'); if(b) b.click(); return "1"; })()`);
    await evalJson(client, sessionId, `(() => { const c=(s)=>{const e=document.querySelector(s); if(e) e.click();}; c('[data-mx=go][data-screen=hub]'); c('[data-mx=elder]'); return "1"; })()`);
    await shot(client, sessionId, "09-elderly");
    await evalJson(client, sessionId, `(() => { if(window.I18N&&I18N.set) I18N.set("ar"); document.querySelector('[data-mx=go][data-screen=list]')?.click(); const back=document.querySelector('[data-mx=go][data-screen=hub]'); if(back) back.click(); const u=document.querySelector('[data-mx=track][data-track=umrah]'); if(u) u.click(); return "1"; })()`);
    const ar = await evalJson(client, sessionId, `(() => { const s=document.getElementById("page-manasik"); return JSON.stringify({ dir:s.dir, lang:s.lang, text:s.innerText.includes("مناسك العمرة") }); })()`);
    await shot(client, sessionId, "10-arabic-rtl");
    await evalJson(client, sessionId, `(() => { const b=document.querySelector('[data-mx=travel]'); if(b) b.click(); else if(window.go) window.go("umrah"); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 200));
    const umrah = await evalJson(client, sessionId, `JSON.stringify({ on: document.getElementById("page-umrah").classList.contains("on"), text: document.getElementById("page-umrah").innerText.includes("Pembanding") || document.getElementById("umStack").innerText.length>40 })`);
    await shot(client, sessionId, "umrah-unchanged");
    const manasikReqs = reqs.filter((u) => /bm-rafiq-manasik|rafiq-core|manasik\/ikon|pack-placeholder/.test(u));
    return { home, audio, ar, umrah, logs, manasikReqs };
  });
  console.log("SMOKE", JSON.stringify(report.smoke, null, 2).slice(0, 4000));

  report.flagOff = await withChrome(here, async ({ client, sessionId, events, reqs }) => {
    await goto(client, sessionId, events, `http://127.0.0.1:${port}/#beranda`);
    await new Promise((r) => setTimeout(r, 400));
    const body = await evalJson(client, sessionId, `(() => {
      const p5=document.querySelector('[data-rukun="5"]');
      return JSON.stringify({
        sub: p5 && p5.querySelector("small") && p5.querySelector("small").textContent,
        go: p5 && p5.getAttribute("data-go"),
        card: !!document.getElementById("bmManasikCard"),
        page: !!document.getElementById("page-manasik"),
        quran: !!document.getElementById("page-quran"),
        jadwal: !!document.getElementById("page-jadwal"),
        login: window.KUSYU_CONFIG.loginEnabled,
        syahadah: (document.querySelector('[data-rukun="1"]')||{}).innerText || ""
      });
    })()`);
    await evalJson(client, sessionId, `(() => { const b=document.querySelector('[data-rukun="5"]'); if(b) b.click(); return "1"; })()`);
    await new Promise((r) => setTimeout(r, 300));
    const after = await evalJson(client, sessionId, `JSON.stringify({ umrah: document.getElementById("page-umrah").classList.contains("on"), manasik: !!(document.getElementById("page-manasik")&&document.getElementById("page-manasik").classList.contains("on")) })`);
    await shot(client, sessionId, "beranda-flag-off");
    return { body, after, hits: reqs.filter((u) => /bm-rafiq-manasik\.js|rafiq-core/.test(u)) };
  });
  console.log("OFF", JSON.stringify(report.flagOff));

  report.stress = await withChrome(here, async ({ client, sessionId, events, logs }) => {
    await client.send("Emulation.setCPUThrottlingRate", { rate: 6 }, sessionId);
    await goto(client, sessionId, events, `http://127.0.0.1:${port}/?flag=manasik#manasik`);
    await evalJson(client, sessionId, `new Promise((res)=>{const t=Date.now();const tick=()=>{if(document.getElementById("page-manasik")||Date.now()-t>6000) res("1"); else setTimeout(tick,40);};tick();})`);
    const beforeNodes = await evalJson(client, sessionId, `String(document.getElementsByTagName("*").length)`);
    const stress = await evalJson(client, sessionId, `(() => {
      const errs = [];
      const click = (sel) => { const el=document.querySelector(sel); if(!el) { errs.push("missing "+sel); return false; } el.click(); return true; };
      const hub = () => { if(window.go) window.go("manasik"); };
      for (let i=0;i<40;i++) { hub(); if(window.go) window.go("beranda"); }
      hub();
      for (let i=0;i<25;i++) { hub(); click('[data-mx=go][data-screen=quiz]'); click('[data-mx=pick][data-choice=a]'); click('[data-mx=check]'); }
      for (let i=0;i<20;i++) { hub(); click('[data-mx=go][data-screen=sim]'); click('[data-mx=sim-next]'); click('[data-mx=sim-reset]'); }
      for (let i=0;i<20;i++) { if(window.I18N&&I18N.set) I18N.set(i%2?"ar":"id"); hub(); }
      for (let i=0;i<20;i++) { hub(); click('[data-mx=elder]'); }
      for (let i=0;i<10;i++) { hub(); click('[data-mx=go][data-screen=quiz]'); for (let k=0;k<5;k++) click('[data-mx=check]'); click('[data-mx=export]'); }
      const sec=document.getElementById("page-manasik");
      const box=sec?sec.getBoundingClientRect():{width:0};
      const overflow = sec ? sec.scrollWidth - sec.clientWidth : 0;
      const btns=[...document.querySelectorAll("#page-manasik button")].slice(0,8).map(b=>Math.round(b.getBoundingClientRect().height));
      return JSON.stringify({ errs, nodes: document.getElementsByTagName("*").length, before: ${beforeNodes}, overflow, btns, dir: sec&&sec.dir, on: sec&&sec.classList.contains("on") });
    })()`);
    return { stress, logs };
  }, { cpu: 6 });
  console.log("STRESS", JSON.stringify(report.stress, null, 2).slice(0, 3000));
} finally {
  server.close();
}
fs.writeFileSync("/tmp/bm-manasik-report.json", JSON.stringify(report, null, 2));
console.log("WROTE /tmp/bm-manasik-report.json");
