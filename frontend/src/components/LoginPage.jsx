import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [input, setInput] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (input === 'admin' && password === 'admin') {
      // Admin login
      navigate('/admin');
    } else if (!isNaN(input)) {
      // Student login with roll number
      navigate(`/student/${input}`);
    } else {
      alert('Invalid credentials. Try again.');
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="text"
          placeholder="Enter ID or Roll Number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Password (admin = teacher)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Sign In</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    marginTop: '100px',
    textAlign: 'center',
  },
  form: {
    display: 'inline-block',
    textAlign: 'left',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
  },
  input: {
    display: 'block',
    width: '250px',
    margin: '10px 0',
    padding: '8px',
  },
  button: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default LoginPage;
