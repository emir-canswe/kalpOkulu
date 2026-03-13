import { useState } from "react";
import HomeScreen from "./screens/HomeScreen";
import ScenarioScreen from "./screens/ScenarioScreen";
import ResultScreen from "./screens/ResultScreen";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);

  return (
    <div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh" }}>
      {screen === "home" && (
        <HomeScreen onStart={() => setScreen("scenario")} />
      )}
      {screen === "scenario" && (
        <ScenarioScreen
          score={score}
          questionCount={questionCount}
          onCorrect={() => { setScore(s => s + 1); setQuestionCount(q => q + 1); }}
          onWrong={() => setQuestionCount(q => q + 1)}
          onFinish={() => setScreen("result")}
        />
      )}
      {screen === "result" && (
        <ResultScreen score={score} total={questionCount} onRestart={() => { setScore(0); setQuestionCount(0); setScreen("home"); }} />
      )}
    </div>
  );
}