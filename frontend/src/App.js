import { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import TeacherDashboard from "./components/TeacherDashboard";
import StudentDashboard from "./components/StudentDashboard";

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return (
      <div>
        <Signup />
        <hr />
        <Login setUser={setUser} />
      </div>
    );
  }

  return user.role === "Teacher"
    ? <TeacherDashboard user={user} />
    : <StudentDashboard user={user} />;
}

export default App;
