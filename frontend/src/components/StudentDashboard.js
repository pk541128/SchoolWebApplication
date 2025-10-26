import { useState, useEffect } from "react";
import QuizTake from "./QuizTake";

function StudentDashboard({ user }) {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [completed, setCompleted] = useState({}); // track completed

  useEffect(() => {
    fetch("http://localhost:5000/courses")
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error(err));
  }, []);

  const markCompleted = (courseId) => {
    fetch("http://localhost:5000/progress/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId: user.id, courseId, score: 0 })
    })
      .then(res => res.json())
      .then(() => setCompleted(prev => ({ ...prev, [courseId]: true })));
  };

  return (
    <div>
      <h1>Student Dashboard</h1>
      <h2>Welcome, {user.name}</h2>
      <h3>Available Courses:</h3>
      <ul>
        {courses.map(course => (
          <li key={course.id}>
            <strong>{course.title}</strong> — {course.description}
            <div>
              <button onClick={() => setSelectedCourse(course.id)} disabled={completed[course.id]}>
                Take Quiz
              </button>
              <button onClick={() => markCompleted(course.id)} disabled={completed[course.id]}>
                Mark Completed
              </button>
              {completed[course.id] && <span> ✅ Completed</span>}
            </div>
          </li>
        ))}
      </ul>

      {selectedCourse && (
        <QuizTake
          courseId={selectedCourse}
          studentId={user.id}
          onComplete={() => { setSelectedCourse(null); setCompleted(prev => ({ ...prev, [selectedCourse]: true })); }}
        />
      )}
    </div>
  );
}

export default StudentDashboard;
