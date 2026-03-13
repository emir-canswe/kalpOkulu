import { useState, useEffect } from "react";
import { generateScenario, explainWrongAnswer } from "../services/claudeApi";

export default function ScenarioScreen({ score, questionCount, onCorrect, onWrong, onFinish }) {
    const [scenario, setScenario] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const [feedback, setFeedback] = useState(null);
    const [feedbackLoading, setFeedbackLoading] = useState(false);

    useEffect(() => {
        loadScenario();
    }, []);

    async function loadScenario() {
        setLoading(true);
        setSelected(null);
        setFeedback(null);
        const data = await generateScenario();
        setScenario(data);
        setLoading(false);
    }

    async function handleAnswer(option) {
        if (selected) return;
        setSelected(option);

        if (option.dogru) {
            onCorrect();
            setFeedback({ type: "correct", text: scenario.aciklama });
        } else {
            onWrong();
            setFeedbackLoading(true);
            const dogruSecenek = scenario.secenekler.find(s => s.dogru);
            const aciklama = await explainWrongAnswer(scenario.hikaye, option.metin, dogruSecenek.metin);
            setFeedback({ type: "wrong", text: aciklama });
            setFeedbackLoading(false);
        }
    }

    if (loading) return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#FFF8E1",
            fontFamily: "'Nunito', sans-serif",
            fontSize: 24
        }}>
            ✨ Yükleniyor...
        </div>
    );

    return (
        <div style={{
            minHeight: "100vh",
            background: "#FFF8E1",
            fontFamily: "'Nunito', sans-serif",
            padding: 24,
            display: "flex",
            flexDirection: "column"
        }}>
            {/* Skor */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                <span style={{ fontSize: 16, color: "#888" }}>Soru {questionCount + 1}</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: "#F06292" }}>⭐ {score}</span>
            </div>

            {/* Emoji + Hikaye */}
            <div style={{
                background: "white",
                borderRadius: 24,
                padding: 24,
                marginBottom: 24,
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                textAlign: "center"
            }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>{scenario.emoji}</div>
                <p style={{ fontSize: 18, color: "#444", lineHeight: 1.6, margin: 0 }}>{scenario.hikaye}</p>
            </div>

            {/* Soru */}
            <p style={{ fontSize: 20, fontWeight: 800, color: "#5D4037", textAlign: "center", marginBottom: 20 }}>
                {scenario.soru}
            </p>

            {/* Seçenekler */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {scenario.secenekler.map(option => {
                    let bg = "white";
                    let border = "2px solid #EEE";
                    if (selected) {
                        if (option.dogru) { bg = "#E8F5E9"; border = "2px solid #66BB6A"; }
                        else if (selected.harf === option.harf) { bg = "#FFEBEE"; border = "2px solid #EF5350"; }
                    }
                    return (
                        <button
                            key={option.harf}
                            onClick={() => handleAnswer(option)}
                            style={{
                                background: bg,
                                border,
                                borderRadius: 16,
                                padding: "16px 20px",
                                fontSize: 17,
                                fontWeight: 700,
                                cursor: selected ? "default" : "pointer",
                                textAlign: "left",
                                color: "#333",
                                transition: "all 0.2s"
                            }}
                        >
                            {option.harf}. {option.metin}
                        </button>
                    );
                })}
            </div>

            {/* Feedback */}
            {feedbackLoading && (
                <div style={{ marginTop: 24, textAlign: "center", fontSize: 18 }}>🤔 Düşünüyorum...</div>
            )}
            {feedback && (
                <div style={{
                    marginTop: 24,
                    background: feedback.type === "correct" ? "#E8F5E9" : "#FFEBEE",
                    borderRadius: 16,
                    padding: 20,
                    fontSize: 16,
                    color: "#444",
                    lineHeight: 1.6
                }}>
                    {feedback.type === "correct" ? "✅ " : "❌ "}{feedback.text}
                </div>
            )}

            {/* Devam / Bitir */}
            {feedback && !feedbackLoading && (
                <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                    {questionCount + 1 < 5 ? (
                        <button
                            onClick={loadScenario}
                            style={{
                                flex: 1,
                                background: "#F06292",
                                color: "white",
                                border: "none",
                                borderRadius: 50,
                                padding: "16px",
                                fontSize: 18,
                                fontWeight: 800,
                                cursor: "pointer"
                            }}
                        >
                            Sonraki ➡️
                        </button>
                    ) : (
                        <button
                            onClick={onFinish}
                            style={{
                                flex: 1,
                                background: "#66BB6A",
                                color: "white",
                                border: "none",
                                borderRadius: 50,
                                padding: "16px",
                                fontSize: 18,
                                fontWeight: 800,
                                cursor: "pointer"
                            }}
                        >
                            Sonucu Gör 🏆
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}