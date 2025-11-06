const express = require('express');
const router = express.Router();
const { assessmentService } = require('../services/assessmentService');

// Create new assessment
router.post('/', async (req, res, next) => {
  try {
    const assessmentData = req.body;
    const assessmentId = await assessmentService.create(assessmentData);
    res.status(201).json({
      success: true,
      data: { id: assessmentId },
      message: 'Assessment created successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Get all assessments
router.get('/', async (req, res, next) => {
  try {
    const assessments = await assessmentService.find();
    res.json({ success: true, data: assessments });
  } catch (error) {
    next(error);
  }
});

// Get latest assessment for a program
router.get('/latest', async (req, res, next) => {
  try {
    const { programId } = req.query;
    if (!programId) {
      return res.status(400).json({
        success: false,
        message: 'Program ID is required'
      });
    }
    const assessment = await assessmentService.getLatestAssessment(programId);
    res.json({ success: true, data: assessment });
  } catch (error) {
    next(error);
  }
});

// Get assessments by program ID
router.get('/program/:id', async (req, res, next) => {
  try {
    const programId = req.params.id;
    const assessments = await assessmentService.getAssessmentsByProgram(programId);
    res.json({ success: true, data: assessments });
  } catch (error) {
    next(error);
  }
});

module.exports = router;