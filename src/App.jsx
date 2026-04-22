import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import Stats from "./components/Stats"

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", score: 50 },
    { id: 2, name: "Aman", score: 30 },
  ]);

  const [search, setSearch] = useState("");

  const addStudent = (name, score) => {
    const newStudent = {
      id: students.length + 1,
      name,
      score: Number(score),
    };
    setStudents([...students, newStudent]);
  };

  const updateScore = (id, newScore) => {
    const updated = students.map((student) =>
      student.id === id
        ? { ...student, score: Number(newScore) }
        : student
    );
    setStudents(updated);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // 🔥 Stats logic
  const totalStudents = students.length;

  const passedStudents = students.filter(
    (s) => s.score >= 40
  ).length;

  const failedStudents = students.filter(
    (s) => s.score < 40
  ).length;

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex p-5 justify-center bg-linear-to-r from-grey-700 to-purple-400">
      <div className="bg-white p-6 rounded-xl shadow-lg w-187.5">

        <Header />

        {/* 🔥 Stats */}
        <Stats
          total={totalStudents}
          passed={passedStudents}
          failed={failedStudents}
        />

        {/* Search */}
        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 mb-4 border rounded-lg"
        />

        <AddStudentForm addStudent={addStudent} />

        <StudentTable
          students={filteredStudents}
          updateScore={updateScore}
          deleteStudent={deleteStudent}
        />
      </div>
    </div>
  );
}
export default App;