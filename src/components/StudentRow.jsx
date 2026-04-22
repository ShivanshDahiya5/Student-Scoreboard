import { useState } from "react";

function StudentRow({ student, updateScore, deleteStudent }) {
  const [newScore, setNewScore] = useState(student.score);
  const isPass = student.score >= 40;

  return (
    <tr className="text-center border-b hover:bg-gray-100">
      <td className="p-2">{student.name}</td>

      {/* Score input */}
      <td className="p-2">
        <input
          type="number"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
          className="w-20 p-1 border rounded text-center"
        />
      </td>

      {/* Status */}
      <td className="p-2">
        <span
          className={`px-3 py-1 rounded-full text-white text-sm ${
            isPass ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {isPass ? "Pass" : "Fail"}
        </span>
      </td>

      {/* Actions */}
      <td className="p-2 flex justify-center gap-2">
        <button
          onClick={() => updateScore(student.id, newScore)}
          className="bg-blue-400 text-white px-2 py-1 rounded hover:bg-blue-600"
        >
          Update
        </button>

        <button
          onClick={() => deleteStudent(student.id)}
          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;