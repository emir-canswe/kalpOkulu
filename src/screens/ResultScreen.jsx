export default function ResultScreen({ score, total, onRestart }) {
    const percent = Math.round((score / total) * 100);

    let emoji, mesaj;
    if (percent === 100) { emoji = "🏆"; mesaj = "Mükemmel! Sen gerçek bir kalp kahramanısın!"; }
    else if (percent >= 60) { emoji = "⭐"; mesaj = "Çok iyisin! Biraz daha pratik yaparsan mükemmel olacaksın!"; }
    else { emoji = "💪"; mesaj = "괜찮아! Tekrar dene, her seferinde daha iyi olacaksın!"; }

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #F48FB1 0%, #F06292 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 32,
            fontFamily: "'Nunito', sans-serif",
            textAlign: "center"
        }}>
            <div style={{ fontSize: 80 }}>{emoji}</div>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: "white", margin: "16px 0 8px" }}>
                Tebrikler!
            </h2>
            <p style={{ fontSize: 18, color: "white", marginBottom: 32, lineHeight: 1.5 }}>
                {mesaj}
            </p>

            <div style={{
                background: "white",
                borderRadius: 24,
                padding: "24px 48px",
                marginBottom: 40
            }}>
                <div style={{ fontSize: 48, fontWeight: 900, color: "#F06292" }}>
                    {score}/{total}
                </div>
                <div style={{ fontSize: 16, color: "#888", marginTop: 4 }}>doğru cevap</div>
            </div>

            <button
                onClick={onRestart}
                style={{
                    background: "white",
                    color: "#F06292",
                    border: "none",
                    borderRadius: 50,
                    padding: "18px 56px",
                    fontSize: 20,
                    fontWeight: 800,
                    cursor: "pointer",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.15)"
                }}
            >
                Tekrar Oyna 🔄
            </button>
        </div>
    );
}