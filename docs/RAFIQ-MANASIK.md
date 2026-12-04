# Rafiq Manasik — kerangka (jangan digabung)

Kerangka modul tersembunyi untuk pelatih manasik pra-keberangkatan. Ini persiapan saja: flag mati, naskah masih placeholder, tidak untuk rilis, tidak untuk unggah Play, dan tidak mengubah konfigurasi produksi.

Halaman `#umrah` (pembanding paket perjalanan) tidak diubah.

## Menyalakan di perangkat sendiri

Flag bawaan **mati**. Tidak ada entri menu, dan berkas modul tidak diminta saat Beranda dibuka.

1. Buka sekali `?flag=manasik` (contoh: `https://bestmuslim.app/?flag=manasik`).
2. Aplikasi menulis `localStorage["bm_rafiq_manasik"] = "1"`, lalu seperti biasa membuka `#beranda` dan menghapus query dari URL.
3. Muat ulang. Di **Lainnya** muncul tombol dev **Rafiq Manasik**. Atau buka langsung `#manasik`.

Mematikan: buka sekali `?flag=manasik-off`, lalu muat ulang. Atau hapus kunci `bm_rafiq_manasik`.

Perubahan baru terbaca saat muat ulang, karena daftar modul lazy disusun sekali di awal.

Sub-flag koreksi bacaan (antarmuka saja, tidak ada mesin): `?flag=manasik-asr`. Mematikan: `?flag=manasik-asr-off`. Tombol rekam tidak muncul selama sub-flag mati. Tidak ada Web Speech API, tidak ada audio awan, tidak ada `getUserMedia`.

## Berkas

| Berkas | Peran |
|---|---|
| `bm-lazy.js` | Satu-satunya berkas lama yang disentuh. Jika flag mati, tidak mendaftarkan modul. |
| `bm-rafiq-manasik.js` | Layar kerangka. Dimuat hanya saat `#manasik` dibuka. |
| `bm-rafiq-manasik.css` | Gaya modul, terbatas pada `#page-manasik`. |
| `manasik/rafiq-core.js` | Logika murni: paket, skor, tes, ekspor. |
| `manasik/content-pack.schema.json` | Skema JSON Schema draft 2020-12, versi skema `1`. |
| `manasik/pack-placeholder-0.0.1.json` | Paket contoh offline. |
| `test/rafiq-manasik.test.js` | Uji modul. |
| `test/beranda-load.mjs` | Ukur waktu Beranda di Chrome headless. |

## Layar

Mulai, materi per langkah, simulasi offline, kuis offline, mode lansia (huruf besar, tombol minimal 48px, navigasi mundur/lanjut), tes awal dan tes akhir, latihan dengar-ulangi (placeholder), ekspor agregat (berkas JSON + muatan `RM1.` untuk kode QR). Bahasa antarmuka tahap ini: Indonesia dan Arab (`dir=rtl` untuk Arab).

Tautan keluar ke aplikasi resmi berupa tombol nonaktif, tanpa nama produk dan tanpa URL.

## Skema paket

Wajib: `schemaVersion` (1), `packId`, `packVersion` (semver), `contentStatus` (`placeholder` atau `reviewed`), `checksum` (SHA-256), `languages` (`id` dan `ar`), `notice`, `steps`, `quizzes` (`knowledge` atau `simulation`), `assessments.pre`, `assessments.post`, `recitation`.

Setiap langkah punya `audioRef` lokal (`manasik/audio/….mp3`) dan `audioStatus`. Berkas audio **sengaja tidak disertakan**.

Setiap dalil punya `source`, `grade` (`""`, `sahih`, atau `hasan`), `madhhab` (`""` atau `syafii` / `hanafi` / `maliki` / `hanbali`), `translationSource`, dan `locator`. Pada paket contoh semuanya string kosong.

Checksum adalah SHA-256 heks dari JSON kanonik (kunci objek diurutkan, tanpa spasi, kunci `checksum` dibuang). Implementasi: `canonicalize` di `manasik/rafiq-core.js`. Paket `0.0.1` lolos cek ini. Jika checksum gagal, latihan tidak ditampilkan.

Paket dibaca dari berkas lokal yang ikut bundel. Tidak ada URL luar.

## Privasi pada kerangka ini

- Tidak ada akun, tidak ada unggahan, tidak ada analitik.
- Tidak mengumpulkan nama, NIK, paspor, porsi, kesehatan, lokasi, atau kontak.
- Tes awal/akhir memakai ID acak `rm_` + 32 heks, dibuat saat tes pertama disimpan. Bukan identitas akun.
- Skor tersimpan di `localStorage` perangkat. Ekspor hanya agregat (jumlah benar, rata-rata, keyakinan, ID acak). Tidak ada jawaban per butir.
- `publishable` baru benar jika peserta ≥ 10. Satu perangkat selalu di bawah ambang.
- Tes terkunci setelah kirim. Tes awal tidak dibuka lagi setelah tes akhir ada.
- Butir yang dilewati tidak dihitung benar. Urutan soal diacak; kunci mengikuti id butir.
- Tombol **Hapus data di HP ini** menghapus ID, skor, bahasa modul, dan mode lansia. Flag dev tidak ikut terhapus.
- Enkripsi Keystore Android dan jendela waktu UTC keberangkatan belum masuk kerangka web ini.

## Uji

```bash
node --test test/rafiq-manasik.test.js
node test/beranda-load.mjs 5
```

Repo ini tidak punya rangkaian uji otomatis sebelumnya (tidak ada `package.json`, folder uji, atau CI). Tidak ada uji lama yang tadinya lulus lalu gagal. Sepuluh uji baru lulus.

### Waktu Beranda (Chrome headless, 5 kali)

Siap = `#page-beranda` sudah aktif dan tombol hero ada, diukur dengan `performance.now()` segera setelah `DOMContentLoaded`. Angka dalam milidetik.

| Kondisi | Siap median | Siap maks | Load maks | Skrip modul diminta |
|---|---:|---:|---:|---|
| Sebelum perubahan, flag tidak ada | 235 | 377 | 391 | tidak |
| Sesudah, flag mati | 267 | 282 | 307 | tidak |
| Sesudah, flag nyala, tetap di Beranda | 258 | 266 | 304 | tidak |

Semua di bawah 1 detik. Dengan flag nyala, tombol dev ada di Lainnya, tetapi `bm-rafiq-manasik.js`, inti, CSS, dan paket baru diminta saat `#manasik` dibuka.

`loginEnabled` tetap `false`. Halaman `#umrah` tetap ada dan masih bisa dibuka.
