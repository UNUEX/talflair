const express = require('express');
const router = express.Router();
const Event = require('../models/Activity');
const Project = require('../models/Project');
const Research = require('../models/Research');
const Contest = require('../models/Contest');
const Laboratory = require('../models/Laboratory');
const Association = require('../models/Association');

// Submit a new science item
router.post('/:category', async (req, res) => {
  try {
    console.log('POST /api/science/' + req.params.category);
    
    let Model;
    const category = req.params.category;
    
    switch(category) {
      case 'activities':
        Model = Event;
        break;
      case 'projects':
        Model = Project;
        break;
      case 'research':
        Model = Research;
        break;
      case 'contests':
        Model = Contest;
        break;
      case 'laboratories':
        Model = Laboratory;
        break;
      case 'associations':
        Model = Association;
        break;
      default:
        return res.status(400).json({ 
          message: 'Invalid category', 
          available: ['activities', 'projects', 'research', 'contests', 'laboratories', 'associations']
        });
    }

    const newItem = new Model(req.body);
    const savedItem = await newItem.save();
    
    res.status(201).json({ 
      message: 'Data added successfully', 
      id: savedItem._id
    });
    
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get all items for a category
router.get('/:category', async (req, res) => {
  try {
    let Model;
    const category = req.params.category;
    
    switch(category) {
      case 'activities':
        Model = Event;
        break;
      case 'projects':
        Model = Project;
        break;
      case 'research':
        Model = Research;
        break;
      case 'contests':
        Model = Contest;
        break;
      case 'laboratories':
        Model = Laboratory;
        break;
      case 'associations':
        Model = Association;
        break;
      default:
        return res.status(400).json({ message: 'Invalid category' });
    }

    const data = await Model.find({}).sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;