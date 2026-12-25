import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "bm-app-update.js"), "utf8");

function load(extra = {}) {
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    Promise,
    URLSearchParams,
    module: { exports: {} },
    ...extra
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  return sandbox.module.exports;
}

const api = load();

assert.equal(api.cmpVersion("1.0.132", "1.0.133"), -1);
assert.equal(api.cmpVersion("1.0.133", "1.0.133"), 0);
assert.equal(api.cmpVersion("1.0.134", "1.0.133"), 1);

const inactive = api.decide(
  { versionName: "1.0.132", versionCode: 132 },
  { platform: "android", is_active: false, latest_version_code: 133, latest_version: "1.0.133" }
);
assert.equal(inactive.show, false);
assert.equal(inactive.reason, "inactive");

const unknown = api.decide(null, {
  platform: "android",
  is_active: true,
  latest_version_code: 134,
  latest_version: "1.0.134"
});
assert.equal(unknown.show, false);
assert.equal(unknown.reason, "unknown-version");

const current = api.decide(
  { versionName: "1.0.133", versionCode: 133 },
  {
    platform: "android",
    is_active: true,
    latest_version: "1.0.133",
    latest_version_code: 133,
    min_required_version_code: 1,
    force_update: false
  }
);
assert.equal(current.show, false);
assert.equal(current.reason, "up-to-date");

const optional = api.decide(
  { versionName: "1.0.132", versionCode: 132 },
  {
    platform: "android",
    is_active: true,
    latest_version: "1.0.133",
    latest_version_code: 133,
    min_required_version_code: 100,
    force_update: false
  }
);
assert.equal(optional.show, true);
assert.equal(optional.mode, "optional");

const forcedMin = api.decide(
  { versionName: "1.0.120", versionCode: 120 },
  {
    platform: "android",
    is_active: true,
    latest_version: "1.0.133",
    latest_version_code: 133,
    min_required_version_code: 130,
    force_update: false
  }
);
assert.equal(forcedMin.mode, "forced");

const forcedFlag = api.decide(
  { versionName: "1.0.132", versionCode: 132 },
  {
    platform: "android",
    is_active: true,
    latest_version: "1.0.133",
    latest_version_code: 133,
    min_required_version_code: 1,
    force_update: true
  }
);
assert.equal(forcedFlag.mode, "forced");

const iosRow = api.decide(
  { versionName: "1.0.100", versionCode: 100 },
  {
    platform: "ios",
    is_active: true,
    latest_version_code: 133,
    latest_version: "1.0.133"
  }
);
assert.equal(iosRow.show, false);
assert.equal(iosRow.reason, "platform");

const web = load({
  navigator: { userAgent: "Mozilla/5.0 (Linux; Android 14) Chrome/120.0.0.0 Mobile" },
  BM_STORE_BUILD: false,
  location: { hostname: "bestmuslim.app", search: "", href: "https://bestmuslim.app/" }
});
assert.equal(web.isAndroidNative(), false);

const iosNative = load({
  navigator: { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)" },
  BM_STORE_BUILD: true,
  Capacitor: {
    isNativePlatform: () => true,
    getPlatform: () => "ios"
  },
  location: { hostname: "localhost", search: "", href: "https://localhost/" }
});
assert.equal(iosNative.isAndroidNative(), false);
assert.equal(iosNative.isIOS(), true);

const androidNative = load({
  navigator: { userAgent: "Mozilla/5.0 (Linux; Android 14; wv) AppleWebKit/537.36" },
  BM_STORE_BUILD: true,
  Capacitor: {
    isNativePlatform: () => true,
    getPlatform: () => "android"
  },
  location: { hostname: "localhost", search: "", href: "https://localhost/" }
});
assert.equal(androidNative.isAndroidNative(), true);

const previewBlocked = load({
  navigator: { userAgent: "Mozilla/5.0" },
  location: { hostname: "bestmuslim.app", search: "?bmUpdatePreview=forced", href: "https://bestmuslim.app/?bmUpdatePreview=forced" }
});
assert.equal(previewBlocked.previewMode(), "");

const previewLocal = load({
  navigator: { userAgent: "Mozilla/5.0" },
  location: { hostname: "127.0.0.1", search: "?bmUpdatePreview=optional", href: "http://127.0.0.1:8765/?bmUpdatePreview=optional" }
});
assert.equal(previewLocal.previewMode(), "optional");

const bundled = JSON.parse(readFileSync(join(root, "app-update.json"), "utf8"));
assert.equal(bundled.is_active, false);
assert.equal(bundled.platform, "android");
assert.equal(bundled.ios.is_active, false);

const html = readFileSync(join(root, "index.html"), "utf8");
assert.match(html, /bm-app-update\.js/);
assert.match(html, /bm-app-update-config\.js/);
assert.doesNotMatch(html, /instagram/i);

const updateJs = readFileSync(join(root, "bm-app-update.js"), "utf8");
assert.match(updateJs, /wordmark-3d\.png/);
assert.match(updateJs, /wordmark-3d\.webp/);
assert.doesNotMatch(updateJs, /logo-3d\.(png|webp)/);
assert.doesNotMatch(updateJs, /icon-512\.png|icon-192\.png/);
assert.doesNotMatch(updateJs, /bmUpdGold|heroSvg/);

const id = JSON.parse(readFileSync(join(root, "i18n/id.json"), "utf8"));
assert.match(id["update.body.force"], / dan |untuk melanjutkan/);
assert.doesNotMatch(id["update.body.force"], /&/);
assert.doesNotMatch(JSON.stringify(id), /instagram/i);

console.log("app-update tests passed");
