import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [q, setQ] = useState('');

  const fetchJobs = async () => {
    const res = await API.get('/jobs', { params: q ? { search: q } : {} });
    setJobs(res.data);
  };

  useEffect(() => { fetchJobs(); }, []);

  return (
    <div>
      <h3>Job Listings</h3>
      <div>
        <input placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
        <button onClick={fetchJobs}>Search</button>
      </div>
      <ul>
        {jobs.map(j => (
          <li key={j._id} style={{ padding: 10, borderBottom: '1px solid #eee' }}>
            <Link to={`/jobs/${j._id}`}><strong>{j.title}</strong></Link>
            <div>{j.company} • {j.location}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}