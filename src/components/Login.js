import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Back from './common/back/Back';
import { AuthContext } from '../contexts/AuthContext';

export default function Login() {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3001/login', formData);
      if (response.status === 200) {
        const token = response.data.token; // Assuming the token is in response.data.token
        localStorage.setItem('authToken', token);
        login(); // Set the login state
        alert('Login successful');
        navigate('/'); // Redirect to home page after successful login
      }
    } catch (error) {
      setError('Error logging in');
      console.error('Error:', error);
    }
  };
  
  

  return (
    <div style={styles.container}>
      <Back />
      <h2 style={styles.header}>Login</h2>
      {error && <div style={styles.error}>{error}</div>}
      <form onSubmit={handleSubmit} style={styles.form}>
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
        <button type="submit" style={styles.submitButton}>Login</button>
      </form>
      <div style={styles.signupRedirectContainer}>
        <p style={styles.signupRedirectText}>
          Don't have an account?{' '}
          <button onClick={() => navigate('/signup')} style={styles.signupRedirectButton}>
            Sign Up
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
    gap: '10px',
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
  signupRedirectContainer: {
    textAlign: 'center',
    marginTop: '20px',
  },
  signupRedirectText: {
    fontSize: '1em',
    color: '#555',
  },
  signupRedirectButton: {
    backgroundColor: 'transparent',
    color: '#1eb2a6',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1em',
    textDecoration: 'underline',
  },
};
