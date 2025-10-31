import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function App() {
  return (
    <div>
      <header style={{ padding: 20, borderBottom: '1px solid #ddd' }}>
        <h2 style={{ display: 'inline' }}>TalentFlow</h2>
        <nav style={{ float: 'right' }}>
          <Link to="/jobs" style={{ marginRight: 10 }}>Jobs</Link>
          <Link to="/dashboard" style={{ marginRight: 10 }}>Dashboard</Link>
          <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>
      <main style={{ padding: 20 }}>
        <Outlet />
      </main>
      <footer style={{ padding: 20, borderTop: '1px solid #eee', textAlign: 'center' }}>
        &copy; TalentFlow
      </footer>
    </div>
  );
}