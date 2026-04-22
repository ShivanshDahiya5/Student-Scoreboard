import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !score) return;

    addStudent(name, score);
    setName("");
    setScore("");
  };

  return (
    <form className="flex gap-2 mb-4" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 p-2 border rounded-lg"
      />

      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        className="flex-1 p-2 border rounded-lg"
      />

      <button className="bg-indigo-500 text-white px-4 rounded-lg hover:bg-indigo-600">
        Add
      </button>
    </form>
  );
}

export default AddStudentForm;