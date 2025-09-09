import React, { useState } from 'react';

function Login({ onLogin }) {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = onLogin(credentials);
    if (!success) {
      setError('Invalid credentials!');
    }
  };

  return (
    <div className="current-weather-container">
      <h1>Login</h1><br></br>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={credentials.username}
          onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
        /> <br></br><br></br>
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
        /> <br></br><br></br>
        <button type="submit">Login</button>
        {error && <p>{error}</p>}
      </form>
    </div>
);
}

export default Login;
