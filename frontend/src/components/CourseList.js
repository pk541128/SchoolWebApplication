<ul>
  {courses.map(course => (
    <li key={course.id}>
      <strong>{course.title}</strong>: {course.description}
      <button onClick={() => setSelectedCourse(course.id)}>Take Quiz</button>
      <button onClick={() => markCompleted(course.id)}>Mark Completed</button>
    </li>
  ))}
</ul>
