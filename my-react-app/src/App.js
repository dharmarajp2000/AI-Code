import { useState } from "react";
import axios from "axios";

function App() {

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  // const students = ['Dharmaraj', 'Sujal', 'Bhavesh', 'Rohan'];

  // const num1 = 10;
  // const arr = [10, 20, 30, 40, 50]

  const saveStudent = () => {

    axios.post("http://localhost:8080/students", {
      id: Date.now(),
      name: name,
      course: course
    })
      .then(() => {
        alert("Student Added");
      });
  };

  return (
    <div>

      <h1>Add Student</h1>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Course"
        onChange={(e) => setCourse(e.target.value)}
      />

      <br /><br />

      <button onClick={saveStudent}>
        Save Student
      </button>




    </div>
  );
}

export default App;