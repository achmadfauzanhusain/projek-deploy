import "dotenv/config";
import express from "express";
import Groq from "groq-sdk";

const app = express();
const PORT = process.env.PORT || 3000;
const groq = process.env.GROQ_API_KEY ? new Groq({ apiKey: process.env.GROQ_API_KEY }) : null;

app.use(express.json({ limit: "1mb" }));

// Saat lokal, halaman diambil dari folder public/.
// Di Vercel, folder public/ otomatis disajikan lewat CDN.
app.use(express.static("public"));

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
