/*! Best Muslim — remote update check endpoints.
 *  Public client values only (anon / publishable). RLS keeps writes closed.
 *  Native store sync may overwrite BM_NATIVE_APP with the installed version. */
window.BM_APP_UPDATE_CONFIG = {
  appId: "app.bestmuslim",
  playStoreMarket: "market://details?id=app.bestmuslim",
  playStoreHttps: "https://play.google.com/store/apps/details?id=app.bestmuslim",
  remoteJsonUrls: [
    "https://bestmuslim.app/app-update.json"
  ],
  supabaseUrl: "https://odhiyiuamhaqtrxiwlul.supabase.co",
  supabaseAnonKey: "sb_publishable_49V4QHc6kP2TfFdrBG6D3g_XlUJGNPp",
  supabaseTable: "app_update_config",
  fetchTimeoutMs: 4500,
  softRemindHours: 24
};

window.BM_NATIVE_APP = window.BM_NATIVE_APP || {
  platform: "",
  appId: "app.bestmuslim",
  versionName: "",
  versionCode: 0
};
