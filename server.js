import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import Groq from "groq-sdk";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HALAMAN = path.join(__dirname, "public", "index.html");

const app = express();
const PORT = process.env.PORT || 3000;
const groq = process.env.GROQ_API_KEY ? new Groq({ apiKey: process.env.GROQ_API_KEY }) : null;

app.use(express.json({ limit: "1mb" }));

// Halaman utama. Di Vercel, alamat "/" ditangani Express, jadi harus ada route ini.
app.get("/", (req, res) => {
  if (fs.existsSync(HALAMAN)) return res.sendFile(HALAMAN);
  // Cadangan: di Vercel, isi folder public/ juga disajikan langsung oleh CDN.
  res.redirect("/index.html");
});

// Saat dijalankan lokal, file lain di public/ disajikan dari sini.
app.use(express.static(path.join(__dirname, "public")));

app.post("/ringkas", async (req, res) => {
  if (!groq) {
    return res.status(500).json({ error: "GROQ_API_KEY belum diatur di server." });
  }

  const teks = (req.body?.teks || "").trim();
  if (!teks) {
    return res.status(400).json({ error: "Teks masih kosong." });
  }

  try {
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b", // cek model terbaru di console.groq.com
      messages: [
        { role: "system", content: "Ringkas teks pengguna menjadi 3 poin singkat dalam bahasa Indonesia." },
        { role: "user", content: teks },
      ],
    });
    res.json({ hasil: completion.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Gagal meminta ringkasan ke Groq: " + err.message });
  }
});

// Di Vercel, server tidak perlu listen sendiri: Vercel memakai app yang diekspor.
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Buka http://localhost:${PORT}`));
}

export default app;
