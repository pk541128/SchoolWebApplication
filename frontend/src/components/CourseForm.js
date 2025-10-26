import { useState } from "react";

function CourseForm({ user, setCourses }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddCourse = async () => {
    const res = await fetch("http://localhost:5000/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ teacherId: user.id, title, description }),
    });
    const data = await res.json();
    if (data.error) alert(data.error);
    else {
      setCourses(prev => [...prev, data]);
      setTitle("");
      setDescription("");
      alert("Course added!");
    }
  };

  return (
    <div>
      <h3>Add Course</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Course Title" />
      <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <button onClick={handleAddCourse}>Add Course</button>
    </div>
  );
}

export default CourseForm;
