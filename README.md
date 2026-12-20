# modul13 — Ringkas Cepat (Node.js + Express)

Tempel teks, klik **Ringkas**, lalu dapatkan ringkasan 3 poin dari Groq.

## Struktur

```
modul13/
├── server.js      # server Express + panggilan Groq
├── index.html     # textarea + tombol + area hasil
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
