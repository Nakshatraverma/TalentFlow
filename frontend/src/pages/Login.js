import React, { useState } from 'react';
import API, { setToken } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await API.post('/auth/login', form);
      localStorage.setItem('tf_token', data.token);
      setToken(data.token);
      nav('/jobs');
    } catch (e) {
      setErr(e.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div>
          <label>Email</label><br />
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        </div>
        <div style={{ marginTop: 10 }}>
          <button type="submit">Login</button>
        </div>
        {err && <p style={{ color: 'red' }}>{err}</p>}
      </form>
    </div>
  );
}