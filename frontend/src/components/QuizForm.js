import { useState } from "react";

function QuizForm({ courseId }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState("");

  const handleAddQuiz = async () => {
    const res = await fetch("http://localhost:5000/quizzes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, question, options, correctAnswer: correct }),
    });
    const data = await res.json();
    if (data.error) alert(data.error);
    else {
      alert("Quiz added!");
      setQuestion("");
      setOptions(["", "", "", ""]);
      setCorrect("");
    }
  };

  const updateOption = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  return (
    <div>
      <h4>Add Quiz</h4>
      <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Question" />
      {options.map((opt, idx) => (
        <input key={idx} value={opt} onChange={e => updateOption(idx, e.target.value)} placeholder={`Option ${idx+1}`} />
      ))}
      <input value={correct} onChange={e => setCorrect(e.target.value)} placeholder="Correct Answer" />
      <button onClick={handleAddQuiz}>Add Quiz</button>
    </div>
  );
}

export default QuizForm;
