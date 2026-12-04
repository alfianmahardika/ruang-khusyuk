# Best Muslim Manasik — jangan digabung

Modul latihan manasik pra-keberangkatan, nama di layar **Best Muslim Manasik** (Arab: **مناسك بست مسلم**). Flag mati. Naskah masih placeholder. Bukan untuk rilis, bukan untuk unggah Play, dan tidak mengubah konfigurasi produksi.

Halaman `#umrah` (pembanding paket perjalanan) tidak diubah. Kartu Paket travel di hub hanya membuka halaman itu.

## Menyalakan di perangkat sendiri

Flag bawaan **mati**. Tidak ada kartu Beranda, pilar 5 tetap bertuliskan "Paket travel", dan berkas modul tidak diminta saat Beranda dibuka.

1. Buka sekali `?flag=manasik` (contoh: `https://bestmuslim.app/?flag=manasik`).
2. Aplikasi menulis `localStorage["bm_rafiq_manasik"] = "1"`, lalu seperti biasa membuka `#beranda` dan menghapus query dari URL.
3. Muat ulang. Di Beranda muncul kartu **Best Muslim Manasik** dengan lencana **Baru**, dan sublabel pilar 5 (Haji/Umrah) menjadi **Manasik, travel**. Ketuk pilar 5 atau kartu itu untuk membuka hub. Atau buka langsung `#manasik`.

Mematikan: buka sekali `?flag=manasik-off`, lalu muat ulang. Atau hapus kunci `bm_rafiq_manasik`. Dengan flag mati, tampilan kembali seperti aplikasi sekarang.

Perubahan baru terbaca saat muat ulang, karena daftar modul lazy disusun sekali di awal.

Sub-flag koreksi bacaan (antarmuka saja, tidak ada mesin): `?flag=manasik-asr`. Mematikan: `?flag=manasik-asr-off`. Tombol koreksi tidak muncul selama sub-flag mati. Tidak ada Web Speech API, tidak ada audio awan, tidak ada `getUserMedia`. Audio tidak pernah diputar otomatis, dan berkas audio memang tidak disertakan.

## Berkas

| Berkas | Peran |
|---|---|
| `bm-lazy.js` | Satu-satunya berkas lama yang disentuh. Jika flag mati, tidak mendaftarkan modul dan tidak menyisipkan kartu. |
| `bm-rafiq-manasik.js` | Layar hub, daftar, detail, simulasi, kuis, hasil, mode lansia. Dimuat hanya saat hub dibuka. |
| `bm-rafiq-manasik.css` | Gaya modul, terbatas pada `#page-manasik`. Tema espresso dan emas, sama seperti kartu aplikasi. |
| `manasik/ikon/*.webp` | Ikon 3D 160px, beberapa kilobita, `loading="lazy"`. Bukan gambar makhluk bernyawa. |
| `manasik/rafiq-core.js` | Logika murni: paket, skor, tes, ekspor. |
| `manasik/content-pack.schema.json` | Skema JSON Schema draft 2020-12, versi skema `1`. |
| `manasik/pack-placeholder-0.0.1.json` | Paket contoh offline. |
| `test/rafiq-manasik.test.js` | Uji modul. |
| `test/beranda-load.mjs` | Ukur waktu Beranda di Chrome headless. |

Nama berkas internal dan kunci `bm_rafiq_manasik` tidak ditampilkan ke pengguna.

## Layar

Hub (Manasik Haji, Manasik Umrah, Simulasi, Kuis, Mode lansia, Paket travel), daftar langkah, detail dengan pemutar yang tidak menyala sendiri, simulasi hitung putaran, kuis contoh, hasil pra/pasca, mode lansia (huruf besar, tombol minimal 48px), tes awal dan tes akhir, ekspor agregat (berkas JSON + muatan `RM1.`). Bahasa antarmuka: Indonesia dan Arab (`dir=rtl` untuk Arab).

Teks di layar bertanda contoh. Bukan naskah resmi, bukan ayat, dan bukan terjemahan.

Tautan keluar ke aplikasi resmi berupa tombol nonaktif, tanpa nama produk dan tanpa URL.

## Skema paket

Wajib: `schemaVersion` (1), `packId`, `packVersion` (semver), `contentStatus` (`placeholder` atau `reviewed`), `checksum` (SHA-256), `languages` (`id` dan `ar`), `notice`, `steps`, `quizzes` (`knowledge` atau `simulation`), `assessments.pre`, `assessments.post`, `recitation`.

Setiap langkah punya `audioRef` lokal (`manasik/audio/….mp3`) dan `audioStatus`. Berkas audio **sengaja tidak disertakan**.

Setiap dalil punya `source`, `grade` (`""`, `sahih`, atau `hasan`), `madhhab` (`""` atau `syafii` / `hanafi` / `maliki` / `hanbali`), `translationSource`, dan `locator`. Pada paket contoh semuanya string kosong.

Checksum adalah SHA-256 heks dari JSON kanonik (kunci objek diurutkan, tanpa spasi, kunci `checksum` dibuang). Implementasi: `canonicalize` di `manasik/rafiq-core.js`. Paket `0.0.1` lolos cek ini. Jika checksum gagal, latihan berangka tidak ditampilkan. Daftar langkah contoh di layar tetap bisa dibuka karena itu salinan antarmuka, bukan naskah paket.

Paket dibaca dari berkas lokal yang ikut bundel. Tidak ada URL luar.

## Privasi pada modul ini

- Tidak ada akun, tidak ada unggahan, tidak ada analitik.
- Tidak mengumpulkan nama, NIK, paspor, porsi, kesehatan, lokasi, atau kontak.
- Tes awal/akhir memakai ID acak `rm_` + 32 heks, dibuat saat tes pertama disimpan. Bukan identitas akun. Di layar, sebelum ID itu ada, yang tampil adalah kode contoh.
- Skor tersimpan di `localStorage` perangkat. Ekspor hanya agregat (jumlah benar, rata-rata, keyakinan, ID acak). Tidak ada jawaban per butir.
- `publishable` baru benar jika peserta ≥ 10. Satu perangkat selalu di bawah ambang.
- Tes terkunci setelah kirim. Tes awal tidak dibuka lagi setelah tes akhir ada.
- Butir yang dilewati tidak dihitung benar. Urutan soal tes diacak; kunci mengikuti id butir.
- Tombol **Hapus data di HP ini** menghapus ID, skor, bahasa modul, mode lansia, dan kemajuan langkah. Flag dev tidak ikut terhapus.
- Enkripsi Keystore Android dan jendela waktu UTC keberangkatan belum masuk modul web ini.

## Uji

```bash
node --test test/rafiq-manasik.test.js
node test/manasik-browser.mjs full 5
```

`node test/beranda-load.mjs 5` masih mengukur Beranda. Uji layar, regresi, dan beban ada di `test/manasik-browser.mjs`.

### Waktu Beranda (Chrome headless, 5 kali, 4 Desember 2026)

Siap = `#page-beranda` sudah aktif dan tombol hero ada. Angka dalam milidetik. Bahasa dipaksa Indonesia agar setara.

| Kondisi | Siap median | Siap maks | Skrip modul diminta |
|---|---:|---:|---|
| Baseline `main` (`bm-lazy.js` lama) | 199 | 204 | tidak |
| Flag mati | 191 | 195 | tidak |
| Flag nyala, tetap di Beranda | 199 | 204 | tidak |
| Flag nyala, CPU 4× | 736 | 774 | tidak |

Semua di bawah 1 detik. Dengan flag nyala, Beranda hanya menambah kartu dan satu WebP ikon (lazy). `bm-rafiq-manasik.js`, inti, CSS, dan paket baru diminta saat hub dibuka.

`loginEnabled` tetap `false`. Halaman `#umrah` tetap ada dan masih bisa dibuka.
