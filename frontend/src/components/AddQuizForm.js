import React, { useState } from "react";

function AddQuizForm({ courseId }) {
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const quizData = {
      courseId,
      question,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
    };

    const res = await fetch("http://localhost:5000/quizzes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quizData),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Quiz added successfully!");
      setQuestion("");
      setOptionA("");
      setOptionB("");
      setOptionC("");
      setOptionD("");
      setCorrectAnswer("");
    } else {
      setMessage("❌ Error adding quiz: " + data.error);
    }
  };

  return (
    <div style={{ marginTop: "1rem", border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
      <h3>Add Quiz for Course ID: {courseId}</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="Question" value={question} onChange={(e) => setQuestion(e.target.value)} required /><br />
        <input placeholder="Option A" value={optionA} onChange={(e) => setOptionA(e.target.value)} required /><br />
        <input placeholder="Option B" value={optionB} onChange={(e) => setOptionB(e.target.value)} required /><br />
        <input placeholder="Option C" value={optionC} onChange={(e) => setOptionC(e.target.value)} required /><br />
        <input placeholder="Option D" value={optionD} onChange={(e) => setOptionD(e.target.value)} required /><br />
        <input placeholder="Correct Answer" value={correctAnswer} onChange={(e) => setCorrectAnswer(e.target.value)} required /><br />
        <button type="submit">Add Quiz</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default AddQuizForm;
