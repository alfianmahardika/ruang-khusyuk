# Pembaruan dalam aplikasi (Android / Google Play)

Modal ini hanya untuk aplikasi Android native `app.bestmuslim`. Situs web `bestmuslim.app` tidak menampilkannya. iOS tidak menampilkannya, termasuk saat 1.0.133 masih dalam tinjauan App Store.

Kode ada di repo web ini agar sinkron native berikutnya bisa menyalin berkas yang sama ke `www/`. Jangan ubah konfigurasi unggah iOS untuk fitur ini.

## Perilaku

- Dicek saat aplikasi dibuka dan saat kembali ke depan (resume).
- **Wajib:** tanpa tombol tutup, tanpa "Nanti saja", tombol kembali Android tidak menutup modal.
- **Opsional:** ada tombol "Nanti saja". Setelah ditutup, modal yang sama tidak muncul lagi selama 24 jam, kecuali `latest_version_code` berubah.
- Tombol Google Play membuka `market://details?id=app.bestmuslim`, lalu cadangan `https://play.google.com/store/apps/details?id=app.bestmuslim`.
- Jika perangkat luring, versi tidak terbaca, atau pemeriksaan jarak jauh gagal, aplikasi **tetap bisa dipakai** (fail open).

Pengguna Play yang masih di 1.0.133 belum memuat kode ini. Modal baru hidup setelah rilis Android berikutnya yang menyertakan berkas ini. Setelah itu, Pak Alfian bisa menyalakan prompt dari konfigurasi jarak jauh tanpa menunggu unggahan lain, selama pengguna sudah memakai rilis yang berisi pemeriksa ini.

## Sumber kebijakan

Urutan baca:

1. Tabel Supabase `app_update_config` (baris `platform=android` dan `is_active=true`)
2. JSON `https://bestmuslim.app/app-update.json`
3. Jika semua gagal: tidak ada modal

Berkas `app-update.json` di repo ini **nonaktif** (`is_active: false`) sampai diubah dengan sengaja.

Kolom / kunci:

| Kunci | Arti |
|---|---|
| `platform` | `android` atau `ios`. Klien hari ini hanya membaca `android`. |
| `min_required_version` / `min_required_version_code` | Di bawah ini = pembaruan wajib |
| `latest_version` / `latest_version_code` | Di bawah ini = ada versi lebih baru |
| `force_update` | `true` = wajib meski masih di atas minimum |
| `title` / `message` | Kosong = pakai teks terjemahan aplikasi |
| `store_url` | Tautan Play. Kosong = tautan `app.bestmuslim` |
| `is_active` | `false` = tidak ada modal |

Play saat ini: **1.0.133**, `versionCode` **133**.

## Menyalakan nanti

1. Terapkan migrasi `supabase/migrations/20261225060000_app_update_config.sql` di proyek Supabase `best-muslim` (`odhiyiuamhaqtrxiwlul`). Jangan dijalankan sebelum siap.
2. Atau unggah `app-update.json` ke `bestmuslim.app` setelah deploy web disetujui.
3. Contoh pembaruan opsional Android:

```sql
update public.app_update_config
set
  latest_version = '1.0.134',
  latest_version_code = 134,
  min_required_version = '1.0.133',
  min_required_version_code = 133,
  force_update = false,
  is_active = true
where platform = 'android';
```

4. Contoh pembaruan wajib:

```sql
update public.app_update_config
set
  latest_version = '1.0.134',
  latest_version_code = 134,
  min_required_version = '1.0.134',
  min_required_version_code = 134,
  force_update = true,
  is_active = true
where platform = 'android';
```

5. Matikan:

```sql
update public.app_update_config
set is_active = false
where platform = 'android';
```

Baris `ios` dibiarkan `is_active = false`. Jangan diaktifkan sebelum aplikasi iOS live.

## Pratinjau lokal

Hanya di localhost:

- Wajib: `http://127.0.0.1:8765/?bmUpdatePreview=forced`
- Opsional: `http://127.0.0.1:8765/?bmUpdatePreview=optional`

Pratinjau tidak aktif di `bestmuslim.app`.

## Sinkron native

Saat menyalin web ke `bestmuslim-native/www/`:

- Set `BM_STORE_BUILD = true`
- Isi `BM_NATIVE_APP.platform = "android"`, `versionName`, dan `versionCode` dari `android/app/build.gradle`
- Pastikan plugin Capacitor App tersedia agar `App.getInfo()` bisa membaca versi terpasang

Jangan mengubah `applicationId`, `versionCode`, atau berkas iOS hanya untuk modal ini.
