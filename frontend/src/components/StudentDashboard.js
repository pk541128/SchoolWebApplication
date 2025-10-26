import { useState, useEffect } from "react";
import QuizTake from "./QuizTake"; // Import the QuizTake component

function StudentDashboard({ user }) {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Fetch all available courses from backend
  useEffect(() => {
    fetch("http://localhost:5000/courses")
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(err => console.error("Error fetching courses:", err));
  }, []);

  // Mark course as completed (without quiz)
  const markCompleted = (courseId) => {
    fetch("http://localhost:5000/progress/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: user.id,
        courseId: courseId,
        score: 0 // 0 if completed without quiz
      })
    })
      .then(res => res.json())
      .then(data => {
        alert("Course marked as completed!");
      })
      .catch(err => console.error("Error marking completed:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Dashboard</h1>
      <h2>Welcome, {user.name}</h2>

      <h3>Available Courses:</h3>
      <ul>
        {courses.map(course => (
          <li key={course.id} style={{ marginBottom: "10px" }}>
            <strong>{course.title}</strong> — {course.description}
            <div style={{ marginTop: "5px" }}>
              <button onClick={() => setSelectedCourse(course.id)}>
                Take Quiz
              </button>{" "}
              <button onClick={() => markCompleted(course.id)}>
                Mark Completed
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Show quiz if course is selected */}
      {selectedCourse && (
        <div style={{ marginTop: "20px", borderTop: "1px solid #ccc", paddingTop: "15px" }}>
          <QuizTake
            courseId={selectedCourse}
            studentId={user.id}
            onComplete={() => setSelectedCourse(null)}
          />
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;


