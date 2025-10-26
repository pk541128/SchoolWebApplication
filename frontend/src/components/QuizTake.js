import { useState, useEffect } from "react";

function QuizTake({ courseId, studentId, onComplete }) {
  const [quizzes, setQuizzes] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Fetch quizzes for this course
  useEffect(() => {
    fetch(`http://localhost:5000/quizzes/course/${courseId}`)
      .then(res => res.json())
      .then(data => setQuizzes(data));
  }, [courseId]);

  // Handle answer selection
  const handleSelect = (quizId, value) => {
    setAnswers(prev => ({ ...prev, [quizId]: value }));
  };

  // Submit quiz
  const handleSubmit = () => {
    let calculatedScore = 0;
    quizzes.forEach(q => {
      if (answers[q.id] === q.correctAnswer) calculatedScore++;
    });
    setScore(calculatedScore);
    setSubmitted(true);

    // Send score to backend
    fetch("http://localhost:5000/progress/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId,
        courseId,
        score: calculatedScore
      })
    }).then(res => res.json())
      .then(data => {
        alert(`Quiz submitted! Your score: ${calculatedScore}`);
        onComplete(); // refresh course list or dashboard if needed
      });
  };

  if (quizzes.length === 0) return <p>Loading quiz...</p>;

  return (
    <div>
      <h3>Take Quiz</h3>
      {quizzes.map(q => (
        <div key={q.id}>
          <p>{q.question}</p>
          {q.options.map((opt, idx) => (
            <label key={idx}>
              <input
                type="radio"
                name={`quiz-${q.id}`}
                value={opt}
                checked={answers[q.id] === opt}
                onChange={() => handleSelect(q.id, opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      {!submitted && <button onClick={handleSubmit}>Submit Quiz</button>}
      {submitted && <p>Your Score: {score} / {quizzes.length}</p>}
    </div>
  );
}

export default QuizTake;
