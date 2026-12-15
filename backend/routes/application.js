const express = require('express');
const router = express.Router();
const Application = require('../models/application');

// Submit a new application
router.post('/', async (req, res) => {
  try {
    const application = new Application({
      vacancyId: req.body.vacancyId,
      name: req.body.name,
      email: req.body.email,
      resume: req.body.resume,
      coverLetter: req.body.coverLetter,
    });
    const newApplication = await application.save();
    res.status(201).json(newApplication);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;