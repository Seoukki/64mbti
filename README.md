# The Personality Archive

Tes kepribadian 64 varian (empat dimensi MBTI ditambah Identity A/T dan Social Orientation C/S) dengan desain vintage editorial: jurnal psikologi klasik, plat ilustrasi botani, dan kartu arsip yang bisa dibagikan.

HTML, CSS, dan JavaScript murni. Tanpa framework, tanpa build step, tanpa login, tanpa database, tanpa AI API. Semua hasil dihitung di browser.

## Struktur

```
/
├── index.html            Beranda
├── test.html             Tes (64 pernyataan)
├── result.html           Hasil  → /result?type=INFJ-AC
├── personalities.html    Ensiklopedia 64 varian, dengan pencarian & filter
├── about.html            Tentang, metode penilaian, privasi, disclaimer
├── 404.html
├── vercel.json           cleanUrls + header cache/keamanan
├── robots.txt
└── assets/
    ├── styles.css        Seluruh gaya (mobile-first)
    ├── core.js           Header, footer, navigasi, utilitas, URL helper
    ├── illustrations.js  16 ilustrasi botani + 16 emblem (SVG prosedural)
    ├── questions.js      Bank pertanyaan + fungsi skor
    ├── personalities.js  Data 16 tipe dasar, 6 dimensi, 4 kabinet, resolver kode
    ├── variants.js       Deskripsi 64 varian (XXXX-AC/AS/TC/TS)
    ├── home.js · test.js · result.js · catalog.js   Skrip per halaman
    ├── sharecard.js      Generator Share Card PNG (2160×2700)
    └── favicon.svg · apple-touch-icon.png · og-image.png
```

## Deploy ke Vercel

1. Push folder ini ke repo GitHub.
2. Di Vercel: **Add New → Project → Import** repo tersebut.
3. Framework Preset: **Other**. Build command dan output directory dikosongkan.
4. Deploy. `vercel.json` sudah mengaktifkan clean URL, jadi `/result?type=INFJ-AC` langsung berfungsi.

Setelah punya domain, ganti `content="/assets/og-image.png"` di setiap file HTML menjadi URL absolut (mis. `https://domainanda.com/assets/og-image.png`) agar pratinjau tautan di WhatsApp/Facebook selalu muncul. Bila ingin, tambahkan juga `sitemap.xml`.

## Menjalankan secara lokal

```bash
npx serve .          # atau
python3 -m http.server 8000
```

Di `localhost` dan `file://`, tautan internal otomatis memakai `.html` (mis. `result.html?type=INFJ`); di domain publik memakai clean URL.

## Metode penilaian

- 64 pernyataan: 12 per dimensi dasar (6 : 6) dan 8 per dimensi tambahan (4 : 4).
- Skala lima titik: −2, −1, 0, +1, +2.
- Pernyataan kutub pertama (E/S/T/J/A/C) menambah skor, kutub kedua (I/N/F/P/T/S) mengurangi.
- Skor mentah: −24 … +24 (dimensi dasar), −16 … +16 (Identity & Social). Persentase kutub pertama = `50 + (skor / maks) × 50`.
- Kode: 4 huruf + `-` + Identity (A/T) + Social (C/S), mis. `INFJ-TC`. Tautan lama 4 huruf (`?type=INFJ-AC`) tetap berfungsi dan menampilkan pemilih varian.
- Bila tepat 50%, hasil condong ke kutub kedua secara konsisten.

## Privasi

- Jawaban disimpan sementara di `sessionStorage` selama tes, lalu dihapus setelah hasil dihitung.
- Tipe dan persentase terakhir disimpan di `localStorage` perangkat pengguna.
- Tautan yang dibagikan hanya memuat kode tipe (`?type=INFJ-AC`), tanpa jawaban atau persentase.

## Disclaimer

Proyek independen untuk refleksi diri dan edukasi. Tidak berafiliasi dengan The Myers-Briggs Company; MBTI® adalah merek dagang pemiliknya. Bukan alat diagnosis psikologis.
