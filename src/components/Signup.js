import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Back from './common/back/Back';

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!formData.name || !formData.phoneNumber || !formData.email || !formData.username || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/signup', formData);
      if (response.data.success) {
        alert('Signup successful');
        navigate('/login'); // Redirect to login page after successful signup
      }
    } catch (error) {
      console.error(error);
      setError('Error signing up');
    }
  };

  return (
    <div style={styles.container}>
      <Back />
      <h2 style={styles.header}>Sign Up</h2>
      {error && <div style={styles.error}>{error}</div>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.submitButton}>Sign Up</button>
      </form>
      <div style={styles.loginRedirectContainer}>
        <p style={styles.loginRedirectText}>
          Already have an account?{' '}
          <button onClick={() => navigate('/login')} style={styles.loginRedirectButton}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    boxSizing: 'border-box',
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '2em',
    color: '#333',
    marginTop: '0',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0',
  },
  input: {
    padding: '12px',
    fontSize: '1em',
    border: '1px solid #ccc',
    borderRadius: '5px',
    marginBottom: '15px',
    outline: 'none',
  },
  submitButton: {
    padding: '12px',
    backgroundColor: '#1eb2a6',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1.1em',
    transition: 'background-color 0.3s',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: '10px',
  },
  loginRedirectContainer: {
    textAlign: 'center',
    marginTop: '20px',
  },
  loginRedirectText: {
    fontSize: '1em',
    color: '#555',
  },
  loginRedirectButton: {
    backgroundColor: 'transparent',
    color: '#1eb2a6',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1em',
    textDecoration: 'underline',
  },
};
