import { func } from 'prop-types';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

LoginForm.propTypes = {
  onLogin: func
};

export function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onLogin(email, password);
    if (success) {
      const previousLocation = JSON.parse(sessionStorage.getItem('previousLocation'));
      if (previousLocation) {
        navigate(previousLocation.pathname);
        sessionStorage.removeItem('previousLocation');
      } else {
        navigate('/');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email:
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Password:
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit">Login</button>
    </form>
  );
}
