/*! Best Muslim — STORE_BUILD flag.
 *  Web (deploy93): false → all features.
 *  Native store sync overwrites this file with true.
 *  Never delete web features; gate at runtime only. */
window.BM_STORE_BUILD = false;
/* Native store sync may fill these. Empty on web so the update modal stays off. */
window.BM_NATIVE_APP = window.BM_NATIVE_APP || {
  platform: "",
  appId: "app.bestmuslim",
  versionName: "",
  versionCode: 0
};
