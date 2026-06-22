import { useState } from "react";
import "./App.css";

function App() {
  const [file, setFile] = useState<File | null>(null);

  const [summary, setSummary] = useState("");
  const [mcqs, setMcqs] = useState("");
  const [flashcards, setFlashcards] = useState("");
  const [examQuestions, setExamQuestions] = useState("");

  const [activeTab, setActiveTab] = useState("summary");
  const [loading, setLoading] = useState(false);

  const cleanText = (text: string) => {
  return text
    .replace(/\*\*/g, "")
    .replace(/===SUMMARY===/g, "")
    .replace(/===MCQS===/g, "")
    .replace(/===FLASHCARDS===/g, "")
    .replace(/===EXAM QUESTIONS===/g, "")
    .trim();
};

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "http://127.0.0.1:8000/generate-study-pack",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      const studyPack = data.study_pack;

      const summaryPart =
        studyPack
          .split("===MCQS===")[0]
          .replace("===SUMMARY===", "");

      const mcqPart =
        studyPack
          .split("===MCQS===")[1]
          ?.split("===FLASHCARDS===")[0] || "";

      const flashcardPart =
        studyPack
          .split("===FLASHCARDS===")[1]
          ?.split("===EXAM QUESTIONS===")[0] || "";

      const examPart =
        studyPack
          .split("===EXAM QUESTIONS===")[1] || "";

      setSummary(cleanText(summaryPart));
setMcqs(cleanText(mcqPart));
setFlashcards(cleanText(flashcardPart));
setExamQuestions(cleanText(examPart));

    } catch (error) {
      console.error(error);
      alert("Generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="hero">
  <h1>🎓 PrepPilot AI</h1>

  <p>
    Transform your study material into
    AI-generated summaries, flashcards,
    MCQs and exam questions in seconds.
  </p>
</div>

      <div className="upload-box">
        <h2>Upload Study Material</h2>

        <input
  type="file"
  accept=".pdf"
  onChange={(e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  }}
/>

{file && (
  <p
    style={{
      color: "#2563eb",
      fontWeight: "bold",
      marginTop: "10px",
    }}
  >
    Selected: {file.name}
  </p>
)}

        <br />
        <br />

        <button onClick={handleUpload}>
  {loading
    ? "🧠 Generating AI Study Pack..."
    : "🚀 Generate Study Pack"}
</button>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>1</h3>
          <p>Study Pack Generated</p>
        </div>

        <div className="stats">
  <div className="stat-card">
    <h3>{summary ? "✓" : "0"}</h3>
    <p>Summary Generated</p>
  </div>

  <div className="stat-card">
    <h3>{mcqs ? "10" : "0"}</h3>
    <p>MCQs</p>
  </div>

  <div className="stat-card">
    <h3>{flashcards ? "15" : "0"}</h3>
    <p>Flashcards</p>
  </div>

  <div className="stat-card">
    <h3>{examQuestions ? "10" : "0"}</h3>
    <p>Exam Questions</p>
  </div>
</div>

        <div className="stat-card">
          <h3>15</h3>
          <p>Flashcards</p>
        </div>

        <div className="stat-card">
          <h3>10</h3>
          <p>Exam Questions</p>
        </div>
      </div>

      <div className="tabs">
        <button
  className={
    activeTab === "summary"
      ? "active-tab"
      : ""
  }
  onClick={() => setActiveTab("summary")}
>
  Summary
</button>

        <button
  className={
    activeTab === "mcqs"
      ? "active-tab"
      : ""
  }
  onClick={() => setActiveTab("mcqs")}
>
  MCQs
</button>

        <button
  className={
    activeTab === "flashcards"
      ? "active-tab"
      : ""
  }
  onClick={() => setActiveTab("flashcards")}
>
  Flashcards
</button>

        <button
  className={
    activeTab === "questions"
      ? "active-tab"
      : ""
  }
  onClick={() => setActiveTab("questions")}
>
  Exam Questions
</button>
      </div>

      <div className="content-card">

        {activeTab === "summary" && (
          <>
            <h2>AI Summary</h2>

            <div className="result-area">
              {summary ||
                "Upload a PDF and generate a study pack."}
            </div>
          </>
        )}

        {activeTab === "mcqs" && (
          <>
            <h2>AI Generated MCQs</h2>

            <div className="result-area">
              {mcqs ||
                "Upload a PDF and generate a study pack."}
            </div>
          </>
        )}

        {activeTab === "flashcards" && (
          <>
            <h2>AI Flashcards</h2>

            <div className="result-area">
              {flashcards ||
                "Upload a PDF and generate a study pack."}
            </div>
          </>
        )}

        {activeTab === "questions" && (
          <>
            <h2>Exam Questions</h2>

            <div className="result-area">
              {examQuestions ||
                "Upload a PDF and generate a study pack."}
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default App;