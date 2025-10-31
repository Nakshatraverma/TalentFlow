import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('tf_token');
    if (token) {
      API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser({ token });
    }
  }, []);
  return (
    <div>
      <h3>Dashboard</h3>
      {user ? <p>Logged in</p> : <p>Please login</p>}
      <p>This dashboard is a placeholder. Extend with stats, my applications, recruiter panels, etc.</p>
    </div>
  );
}