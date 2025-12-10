const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

// Create new assessment (using Report model)
router.post('/', async (req, res, next) => {
  try {
    const assessmentData = req.body;
    const report = new Report(assessmentData);
    await report.save();
    
    res.status(201).json({
      success: true,
      data: report,
      message: 'Assessment created successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Get all assessments
router.get('/', async (req, res, next) => {
  try {
    const assessments = await Report.find().sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      count: assessments.length,
      data: assessments 
    });
  } catch (error) {
    next(error);
  }
});

// Get latest assessment for a program
router.get('/latest', async (req, res, next) => {
  try {
    const { programName } = req.query;
    if (!programName) {
      return res.status(400).json({
        success: false,
        message: 'Program name is required'
      });
    }
    const assessment = await Report.findOne({ programName })
      .sort({ createdAt: -1 });
    res.json({ success: true, data: assessment });
  } catch (error) {
    next(error);
  }
});

// Get assessments by program name
router.get('/program/:name', async (req, res, next) => {
  try {
    const programName = req.params.name;
    const assessments = await Report.find({ programName })
      .sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      count: assessments.length,
      data: assessments 
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
