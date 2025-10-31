const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

const router = express.Router();

// Candidate applies to a job
router.post('/', auth.requireAuth, auth.requireRole('candidate'), async (req, res) => {
  try {
    const { jobId, resumeUrl, coverLetter } = req.body;
    const job = await Job.findById(jobId);
    if (!job || !job.isOpen) return res.status(400).json({ message: 'Job not available' });
    const existing = await Application.findOne({ job: jobId, candidate: req.user._id });
    if (existing) return res.status(400).json({ message: 'Already applied' });
    const app = await Application.create({
      job: jobId,
      candidate: req.user._id,
      resumeUrl,
      coverLetter
    });
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Recruiter or admin list applications for a job
router.get('/job/:jobId', auth.requireAuth, auth.requireRole(['recruiter','admin']), async (req, res) => {
  try {
    const apps = await Application.find({ job: req.params.jobId }).populate('candidate', 'name email');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Candidate list own applications
router.get('/me', auth.requireAuth, auth.requireRole('candidate'), async (req, res) => {
  try {
    const apps = await Application.find({ candidate: req.user._id }).populate('job');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update status (recruiter/admin)
router.put('/:id/status', auth.requireAuth, auth.requireRole(['recruiter','admin']), async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Not found' });
    app.status = req.body.status || app.status;
    await app.save();
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;