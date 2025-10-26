import { useState, useEffect } from "react";
import CourseForm from "./CourseForm";
import AddQuizForm from "./AddQuizForm";

function TeacherDashboard({ user }) {
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState({});

  useEffect(() => {
    fetch(`http://localhost:5000/courses/teacher/${user.id}`)
      .then(res => res.json())
      .then(data => setCourses(data));
  }, [user.id]);

  const fetchProgress = async (courseId) => {
    const res = await fetch(`http://localhost:5000/progress/course/${courseId}?userId=${user.id}&role=Teacher`);
    const data = await res.json();
    setProgress(prev => ({ ...prev, [courseId]: data }));
  };

  return (
    <div>
      <h1>Teacher Dashboard</h1>
      <h2>Welcome, {user.name}</h2>

      <CourseForm user={user} setCourses={setCourses} />

      {courses.map(course => (
        <div key={course.id} style={{ border: "1px solid #ddd", margin: "1rem 0", padding: "1rem", borderRadius: "8px" }}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <AddQuizForm courseId={course.id} />
          <button onClick={() => fetchProgress(course.id)}>View Student Progress</button>
          {progress[course.id] && (
            <ul>
              {progress[course.id].map(p => (
                <li key={p.id}>{p.studentName} — Score: {p.score}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default TeacherDashboard;
