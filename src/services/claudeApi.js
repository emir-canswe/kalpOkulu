const API_KEY = "AIzaSyBQTT96NvZ_He3Q6RlLnCloKFsS5Znhyy8";
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent";

async function callGemini(prompt) {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

export async function generateScenario() {
    const text = await callGemini(`Sen bir çocuk eğitim uzmanısın. 4-9 yaş arası çocuklar için sosyal beceri senaryosu oluştur.
        
Sadece JSON döndür, başka hiçbir şey yazma, markdown kullanma:
{
  "emoji": "tek bir emoji karakter",
  "hikaye": "kısa ve basit bir durum (max 2 cümle)",
  "soru": "ne yapmalısın? veya ne söylemelisin?",
  "secenekler": [
    {"harf": "A", "metin": "doğru davranış", "dogru": true},
    {"harf": "B", "metin": "yanlış davranış", "dogru": false},
    {"harf": "C", "metin": "yanlış davranış", "dogru": false}
  ],
  "aciklama": "doğru cevabın neden doğru olduğu (1 cümle, çocuğa hitap et)"
}`);

    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
}

export async function explainWrongAnswer(hikaye, yanlisCevap, dogruCevap) {
    return await callGemini(`Bir çocuğa (4-9 yaş) şunu açıkla. Çok kısa, sevecen ve basit olsun (max 2 cümle).
        
Durum: ${hikaye}
Çocuğun seçtiği: ${yanlisCevap}
Doğru olan: ${dogruCevap}

Neden yanlış seçti ve doğrusu ne olmalıydı, açıkla.`);
}