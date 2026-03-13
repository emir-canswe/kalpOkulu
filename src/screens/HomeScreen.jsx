export default function HomeScreen({ onStart }) {
    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #FFE082 0%, #FFB74D 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 32,
            fontFamily: "'Nunito', sans-serif"
        }}>
            <div style={{ fontSize: 80 }}>💛</div>
            <h1 style={{
                fontSize: 42,
                fontWeight: 900,
                color: "#5D4037",
                margin: "16px 0 8px",
                textAlign: "center"
            }}>
                Kalp Okulu
            </h1>
            <p style={{
                fontSize: 18,
                color: "#6D4C41",
                textAlign: "center",
                marginBottom: 48,
                lineHeight: 1.5
            }}>
                İyi davranışları öğrenelim! 🌟
            </p>
            <button
                onClick={onStart}
                style={{
                    background: "#F06292",
                    color: "white",
                    border: "none",
                    borderRadius: 50,
                    padding: "18px 56px",
                    fontSize: 22,
                    fontWeight: 800,
                    cursor: "pointer",
                    boxShadow: "0 6px 20px rgba(240,98,146,0.4)"
                }}
            >
                Başla! 🚀
            </button>
        </div>
    );
}