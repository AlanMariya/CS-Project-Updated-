import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  // State for form inputs
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'student'
  });

  // State for validation errors
  const [errors, setErrors] = useState({
    username: '',
    password: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Form validation
  const validateForm = () => {
    let valid = true;
    const newErrors = { ...errors };

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Here you would typically make an API call to authenticate the user
      console.log('Login data:', formData);
      
      // Example: Redirect after successful login
      // history.push('/dashboard');
      
      // Reset form after submission
      setFormData({
        username: '',
        password: '',
        role: 'student'
      });
    }
  };

  return (
    <div className="login-container">
      <div className="underlay-photo"></div>
      <div className="underlay-black"></div>

      <form className="login-form" onSubmit={handleSubmit}>
        {/* Logo strip */}
        <div className="logo-strip">
          <img src="/logo.png.jpeg" className="logo-img" alt="Logo 1" />
          <img src="/vimala logo.jfif" className="logo-img" alt="Logo 2" />
        </div>

        {/* Username field */}
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            className={`login-username ${errors.username ? 'error' : ''}`}
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
          />
          {errors.username && <span className="error-message">{errors.username}</span>}
        </div>

        {/* Password field */}
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            className={`login-password ${errors.password ? 'error' : ''}`}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        {/* Role selection */}
        <div className="form-group">
          <label htmlFor="role">Role:</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="admin">Admin</option>
            <option value="coordinator">Coordinator</option>
            <option value="faculty">Faculty</option>
            <option value="student">Student</option>
          </select>
        </div>

        {/* Submit button */}
        <button type="submit" className="login-submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;