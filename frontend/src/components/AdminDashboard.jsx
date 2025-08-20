import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNumber: '',
    math: '',
    english: '',
    science: ''
  });

  // Fetch students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleEditClick = (student) => {
    setEditingStudentId(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      rollNumber: student.rollNumber,
      math: student.math,
      english: student.english,
      science: student.science
    });
  };

  const handleDeleteClick = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSaveClick = async () => {
    try {
      await axios.put(`http://localhost:8080/api/students/${editingStudentId}`, formData);
      setEditingStudentId(null);
      fetchStudents();
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Email</th>
            <th>Math</th>
            <th>English</th>
            <th>Science</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) =>
            editingStudentId === student.id ? (
              <tr key={student.id}>
                <td><input type="number" name="rollNumber" value={formData.rollNumber} onChange={handleInputChange} disabled /></td>
                <td><input type="text" name="name" value={formData.name} onChange={handleInputChange} /></td>
                <td><input type="email" name="email" value={formData.email} onChange={handleInputChange} /></td>
                <td><input type="number" name="math" value={formData.math} onChange={handleInputChange} /></td>
                <td><input type="number" name="english" value={formData.english} onChange={handleInputChange} /></td>
                <td><input type="number" name="science" value={formData.science} onChange={handleInputChange} /></td>
                <td>
                  <button onClick={handleSaveClick}>Save</button>
                </td>
              </tr>
            ) : (
              <tr key={student.id}>
                <td>{student.rollNumber}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.math}</td>
                <td>{student.english}</td>
                <td>{student.science}</td>
                <td>
                  <button onClick={() => handleEditClick(student)}>Edit</button>
                  <button onClick={() => handleDeleteClick(student.id)}>Delete</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
