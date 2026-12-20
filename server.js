import "dotenv/config";
import express from "express";
import Groq from "groq-sdk";

if (!process.env.GROQ_API_KEY) {
  console.error("GROQ_API_KEY belum diisi. Isi di file .env atau sebagai variabel lingkungan.");
  process.exit(1);
}

const app = express();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => res.sendFile(process.cwd() + "/index.html"));

app.post("/ringkas", async (req, res) => {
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

app.listen(PORT, () => console.log(`Buka http://localhost:${PORT}`));
