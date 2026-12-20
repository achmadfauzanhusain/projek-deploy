# modul13 — Ringkas Cepat (Node.js + Express)

Tempel teks, klik **Ringkas**, lalu dapatkan ringkasan 3 poin dari Groq.

## Struktur

```
modul13/
├── server.js      # server Express + panggilan Groq
├── public/
│   └── index.html # textarea + tombol + area hasil
├── .env           # GROQ_API_KEY=...   (jangan di-commit)
├── .env.example   # contoh isi .env
└── package.json
```

## Menjalankan

Butuh Node.js 18 atau lebih baru.

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Buat kunci API gratis di console.groq.com, lalu isi di `.env`:
   ```
   GROQ_API_KEY=isi_kunci_anda
   ```
3. Jalankan server:
   ```bash
   npm start
   ```
4. Buka http://localhost:3000

Bisa juga tanpa `.env`: `GROQ_API_KEY=isi_kunci_anda node server.js`

Kunci API hanya dipakai di server, jangan dimasukkan ke `index.html`.

## Deploy ke Vercel

1. Di vercel.com, pilih **Add New → Project**, lalu impor repo GitHub ini.
2. Di **Environment Variables**, tambahkan `GROQ_API_KEY` (wajib) dan `GROQ_MODEL` (opsional).
3. Klik **Deploy**. Vercel mengenali aplikasi Express dari `server.js` dan menyajikan `public/` sebagai halaman.

Setiap push ke branch `main` akan di-deploy ulang otomatis.
