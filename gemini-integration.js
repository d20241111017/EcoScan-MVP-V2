// 1) Tetapan API
const GEMINI_API_KEY = "";                // kunci API (dirahsiakan)
const GEMINI_MODEL   = "gemini-3.8-flash";

// 2) Hantar soalan/gambar pengguna ke Gemini bersama prompt + fakta RAG
async function askGemini(parts){
  // RAG: cari fakta yang sepadan dengan soalan pengguna
  const soalan = parts.filter(p => p.text).map(p => p.text).join(' ');
  const fakta  = retrieve(soalan);                     // pilih fakta daripada 7 sumber rasmi

  const body = {
    system_instruction: {                              // prompt EcoScan + REFERENCES
      parts: [{ text: systemPrompt() + refsText(fakta) }]
    },
    contents: [{ role: "user", parts }],               // teks atau gambar (base64)
    generationConfig: { temperature: 0.2, maxOutputTokens: 1024 }
  };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json",
                 "x-goog-api-key": GEMINI_API_KEY },
      body: JSON.stringify(body)
    }
  );

  const data = await res.json();
  return data.candidates[0].content.parts[0].text;    // jawapan AI dalam BM
}

// 3) Gambar dari kamera dihantar sebagai inline_data
// parts = [{ inline_data: { mime_type: "image/jpeg", data: gambarBase64 } }]