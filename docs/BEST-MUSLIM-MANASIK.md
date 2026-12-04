# Best Muslim Manasik — kerangka (jangan digabung)

Modul latihan manasik pra-keberangkatan di dalam Best Muslim. Flag bawaan **mati**. Draf ini tidak untuk digabung, tidak untuk rilis, dan tidak untuk unggah Play.

Nama tampilan: **Best Muslim Manasik** (Indonesia) dan **مناسك بست مسلم** (Arab). Arab memakai `dir=rtl`.

## Menyalakan

1. Buka sekali `?flag=manasik`.
2. Aplikasi menyimpan `localStorage["bm_rafiq_manasik"] = "1"`, lalu tetap membuka Beranda.
3. Muat ulang.

Yang muncul hanya jika flag nyala:

- Rukun 5 berlabel **Haji/Umrah** dengan sublabel **Manasik, travel**. Ketukan membuka hub, bukan halaman paket.
- Kartu **Best Muslim Manasik** dengan lencana **Baru** di Beranda.

Mematikan: `?flag=manasik-off`, lalu muat ulang.

Sub-flag koreksi bacaan (`?flag=manasik-asr`) tetap antarmuka kosong. Tidak ada Web Speech, tidak ada audio awan, tidak ada unggahan.

## Isi layar

Hub (Manasik Haji, Manasik Umrah, Simulasi, Kuis, Mode lansia, dan **Paket travel** yang membuka `#umrah` yang sudah ada). Daftar langkah Umrah (4) dan Haji (7). Detail langkah dengan pemutar manual (tidak otomatis; berkas audio contoh belum ada). Simulasi putaran di rumah, bertanda contoh. Kuis contoh. Hasil pra/pasca bertanda contoh, plus ekspor agregat. Mode lansia: huruf besar, tombol besar, satu langkah per layar.

Semua naskah bertanda contoh / PLACEHOLDER. Bukan naskah buku dan bukan terjemahan Al-Qur'an.

## Berkas

| Berkas | Peran |
|---|---|
| `bm-lazy.js` | Flag. Jika mati, Beranda tidak diubah. |
| `bm-rafiq-manasik.js` / `.css` | Layar. CSS dan JS modul dimuat saat hub dibuka. |
| `manasik/ikon/*.webp` | Ikon 3D 160px. Kartu Beranda memuat satu ikon setelah halaman selesai. |
| `manasik/rafiq-core.js` | Skor, ID acak, ekspor, checksum paket. |
| `manasik/content-pack.schema.json` | Skema paket versi 1. |
| `manasik/pack-placeholder-0.0.1.json` | Paket placeholder offline. |
| `test/rafiq-manasik.test.js` | Uji satuan. |
| `test/manasik-qa.mjs` | Asap, regresi, stres, dan waktu Beranda. |

`#umrah`, azan, jadwal, Al-Qur'an, `loginEnabled` (tetap `false`), dan Supabase tidak diubah.

## Ikon WebP (160×160)

| Berkas | Ukuran |
|---|---:|
| audio.webp | 5.7 KB |
| haji.webp | 4.5 KB |
| kuis.webp | 3.6 KB |
| lansia.webp | 5.2 KB |
| manasik.webp | 5.0 KB |
| materi.webp | 5.3 KB |
| simulasi.webp | 5.7 KB |
| travel.webp | 5.6 KB |
| umrah.webp | 4.6 KB |
| **Jumlah** | **45 KB** |

## Uji

```bash
node --test test/rafiq-manasik.test.js
SKIP_TIME=1 node test/manasik-qa.mjs
node test/manasik-qa.mjs
```

Sepuluh uji satuan lulus. Repo ini tidak punya rangkaian uji otomatis sebelum modul ini.

Waktu Beranda (Chrome headless, 5 kali). Siap = halaman Beranda aktif, milidetik, `performance.now()` setelah `DOMContentLoaded`.

| Kondisi | Siap median | Siap maks | Skrip modul |
|---|---:|---:|---|
| `main` (sebelum modul) | 235 | 246 | tidak |
| Flag mati | 238 | 254 | tidak |
| Flag nyala, tetap di Beranda | 230 | 235 | tidak |
| Flag nyala, CPU 4× | 770 | 793 | tidak |
| Flag nyala, CPU 6× | 1234 | 1375 | tidak |

Pada 4× masih di bawah 1 detik. Pada 6× seluruh kulit aplikasi melewati 1 detik; berkas modul tidak diminta. Itu batas mesin halaman yang sudah ada, bukan unduhan Manasik.
