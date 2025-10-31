import React, { useState } from 'react';
import API, { setToken } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'candidate' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await API.post('/auth/register', form);
      localStorage.setItem('tf_token', data.token);
      setToken(data.token);
      nav('/jobs');
    } catch (e) {
      setErr(e.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h3>Register</h3>
      <form onSubmit={submit}>
        <div>
          <label>Name</label><br />
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div>
          <label>Email</label><br />
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        </div>
        <div>
          <label>Role</label><br />
          <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
          </select>
        </div>
        <div style={{ marginTop: 10 }}>
          <button type="submit">Register</button>
        </div>
        {err && <p style={{ color: 'red' }}>{err}</p>}
      </form>
    </div>
  );
}