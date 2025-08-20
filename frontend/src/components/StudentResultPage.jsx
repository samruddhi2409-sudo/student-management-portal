import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function StudentResultPage() {
  const { rollNumber } = useParams();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/students/roll/${rollNumber}`)
      .then((response) => {
        setStudent(response.data);
      })
      .catch((err) => {
        setError('Student not found with this roll number.');
      });
  }, [rollNumber]);

  if (error) {
    return <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>;
  }

  if (!student) {
    return <h2 style={{ textAlign: 'center' }}>Loading...</h2>;
  }

  return (
    <div style={styles.container}>
      <h2>Student Result</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Math:</strong> {student.math}</p>
      <p><strong>English:</strong> {student.english}</p>
      <p><strong>Science:</strong> {student.science}</p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: '80px auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'left',
  },
};

export default StudentResultPage;
