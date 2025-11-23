const express = require('express');
const router = express.Router();
const Credit = require('../models/credit');

// Get all credits for a store
router.get('/:storeId', (req, res) => {
  try {
    const { storeId } = req.params;
    const credits = Credit.getAll(storeId);
    res.json({ success: true, data: credits });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get credit by ID
router.get('/:storeId/:id', (req, res) => {
  try {
    const credit = Credit.getById(req.params.id);
    if (!credit) {
      return res.status(404).json({ success: false, error: 'Credit not found' });
    }
    res.json({ success: true, data: credit });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new credit
router.post('/', (req, res) => {
  try {
    const credit = Credit.create(req.body);
    res.status(201).json({ success: true, data: credit });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update credit (e.g., mark as paid)
router.put('/:id', (req, res) => {
  try {
    const credit = Credit.update(req.params.id, req.body);
    if (!credit) {
      return res.status(404).json({ success: false, error: 'Credit not found' });
    }
    res.json({ success: true, data: credit });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete credit
router.delete('/:id', (req, res) => {
  try {
    const credit = Credit.delete(req.params.id);
    if (!credit) {
      return res.status(404).json({ success: false, error: 'Credit not found' });
    }
    res.json({ success: true, message: 'Credit deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get high-risk credits
router.get('/:storeId/alerts/high-risk', (req, res) => {
  try {
    const { storeId } = req.params;
    const credits = Credit.getHighRisk(storeId);
    res.json({ success: true, data: credits });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get total outstanding
router.get('/:storeId/summary/total', (req, res) => {
  try {
    const { storeId } = req.params;
    const total = Credit.getTotalOutstanding(storeId);
    res.json({ success: true, data: { totalOutstanding: total } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get recoverable amount
router.get('/:storeId/summary/recoverable', (req, res) => {
  try {
    const { storeId } = req.params;
    const recoverable = Credit.getRecoverableAmount(storeId);
    res.json({ success: true, data: { recoverableAmount: recoverable } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;


