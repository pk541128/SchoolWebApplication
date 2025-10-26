import { useState, useEffect } from "react";
import CourseForm from "./CourseForm";
import AddQuizForm from "./AddQuizForm"; // ✅ added

function TeacherDashboard({ user }) {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/courses/teacher/${user.id}`)
      .then(res => res.json())
      .then(data => setCourses(data));
  }, [user.id]);

  return (
    <div>
      <h1>Teacher Dashboard</h1>
      <h2>Welcome, {user.name}</h2>

      {/* Form to create new course */}
      <CourseForm user={user} setCourses={setCourses} />

      <h3>Your Courses:</h3>

      {/* Show each course and add quiz form */}
      <div>
        {courses.map(course => (
          <div
            key={course.id}
            style={{
              border: "1px solid #ddd",
              margin: "1rem 0",
              padding: "1rem",
              borderRadius: "8px"
            }}
          >
            <h3>{course.title}</h3>
            <p>{course.description}</p>

            {/* ✅ Add Quiz Form for this course */}
            <AddQuizForm courseId={course.id} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeacherDashboard;
