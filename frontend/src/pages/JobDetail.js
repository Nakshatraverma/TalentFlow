import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [cover, setCover] = useState('');

  useEffect(() => {
    API.get(`/jobs/${id}`).then(r => setJob(r.data));
  }, [id]);

  const apply = async () => {
    const token = localStorage.getItem('tf_token');
    if (!token) { alert('Please login as candidate'); return; }
    try {
      await API.post('/applications', { jobId: id, coverLetter: cover });
      alert('Applied successfully');
    } catch (e) {
      alert(e.response?.data?.message || 'Apply failed');
    }
  };

  if (!job) return <div>Loading...</div>;
  return (
    <div>
      <h3>{job.title}</h3>
      <div><strong>{job.company}</strong> • {job.location}</div>
      <p>{job.description}</p>
      <div>
        <h4>Apply</h4>
        <textarea value={cover} onChange={e => setCover(e.target.value)} placeholder="Cover letter (optional)" />
        <br/>
        <button onClick={apply}>Apply</button>
      </div>
    </div>
  );
}