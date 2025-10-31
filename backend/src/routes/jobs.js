const express = require('express');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

const router = express.Router();

// Create job (recruiter or admin)
router.post('/', auth.requireAuth, auth.requireRole(['recruiter','admin']), async (req, res) => {
  try {
    const payload = { ...req.body, createdBy: req.user._id };
    const job = await Job.create(payload);
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// List jobs (open)
router.get('/', async (req, res) => {
  try {
    const q = {};
    if (req.query.open === 'false') q.isOpen = false;
    if (req.query.search) q.$text = { $search: req.query.search };
    const jobs = await Job.find(q).sort({ createdAt: -1 }).limit(200);
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get a job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update job
router.put('/:id', auth.requireAuth, auth.requireRole(['recruiter','admin']), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Not found' });
    // Only creator or admin can update
    if (req.user.role !== 'admin' && String(job.createdBy) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    Object.assign(job, req.body);
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete job
router.delete('/:id', auth.requireAuth, auth.requireRole(['recruiter','admin']), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && String(job.createdBy) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await job.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;