// src/routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

// Save a new report
router.post('/', async (req, res) => {
  try {
    // Validate required fields
    const { institutionName, programName, academicYear } = req.body;
    
    if (!institutionName || !programName || !academicYear) {
      return res.status(400).json({ 
        error: 'Missing required fields: institutionName, programName, and academicYear are required' 
      });
    }

    const report = new Report(req.body);
    await report.save();
    
    res.status(201).json({
      success: true,
      message: 'Report saved successfully',
      data: report
    });
  } catch (error) {
    console.error('Error saving report:', error);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Error saving report' 
    });
  }
});

// Get all reports
router.get('/', async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: reports.length,
      data: reports
    });
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Error fetching reports' 
    });
  }
});

// Get a single report by ID
router.get('/:id', async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({ 
        success: false,
        error: 'Report not found' 
      });
    }
    
    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error fetching report:', error);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Error fetching report' 
    });
  }
});

// Update a report
router.put('/:id', async (req, res) => {
  try {
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!report) {
      return res.status(404).json({ 
        success: false,
        error: 'Report not found' 
      });
    }
    
    res.json({
      success: true,
      message: 'Report updated successfully',
      data: report
    });
  } catch (error) {
    console.error('Error updating report:', error);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Error updating report' 
    });
  }
});

// Delete a report
router.delete('/:id', async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);
    
    if (!report) {
      return res.status(404).json({ 
        success: false,
        error: 'Report not found' 
      });
    }
    
    res.json({
      success: true,
      message: 'Report deleted successfully',
      data: report
    });
  } catch (error) {
    console.error('Error deleting report:', error);
    res.status(500).json({ 
      success: false,
      error: error.message || 'Error deleting report' 
    });
  }
});

module.exports = router;