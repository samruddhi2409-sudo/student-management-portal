import React, { useState } from "react";

function StudentResult() {
  const [rollNumber, setRollNumber] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  const fetchStudentResult = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/students/roll/${rollNumber}`);
      if (!response.ok) {
        throw new Error("Student not found");
      }
      const data = await response.json();
      setStudent(data);
      setError("");
    } catch (err) {
      setStudent(null);
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "500px", margin: "auto" }}>
      <h2>View Student Result</h2>
      <input
        type="text"
        placeholder="Enter Roll Number"
        value={rollNumber}
        onChange={(e) => setRollNumber(e.target.value)}
        style={{ padding: "0.5rem", width: "100%", marginBottom: "1rem" }}
      />
      <button onClick={fetchStudentResult} style={{ padding: "0.5rem 1rem" }}>
        Search
      </button>

      {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}

      {student && (
        <div style={{ marginTop: "2rem", border: "1px solid #ccc", padding: "1rem" }}>
          <h3>Name: {student.name}</h3>
          <p>Email: {student.email}</p>
          <p>Math: {student.math}</p>
          <p>English: {student.english}</p>
          <p>Science: {student.science}</p>
        </div>
      )}
    </div>
  );
}

export default StudentResult;
