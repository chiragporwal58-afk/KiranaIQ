const express = require('express');
const router = express.Router();
const Product = require('../models/product');

// Get all products for a store
router.get('/:storeId', (req, res) => {
  try {
    const { storeId } = req.params;
    const products = Product.getAll(storeId);
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get product by ID
router.get('/:storeId/:id', (req, res) => {
  try {
    const product = Product.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new product
router.post('/', (req, res) => {
  try {
    const product = Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update product
router.put('/:id', (req, res) => {
  try {
    const product = Product.update(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete product
router.delete('/:id', (req, res) => {
  try {
    const product = Product.delete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get near expiry products
router.get('/:storeId/alerts/near-expiry', (req, res) => {
  try {
    const { storeId } = req.params;
    const days = parseInt(req.query.days) || 7;
    const products = Product.getNearExpiry(storeId, days);
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get expired products
router.get('/:storeId/alerts/expired', (req, res) => {
  try {
    const { storeId } = req.params;
    const products = Product.getExpired(storeId);
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Calculate potential loss
router.get('/:storeId/loss/potential', (req, res) => {
  try {
    const { storeId } = req.params;
    const loss = Product.calculatePotentialLoss(storeId);
    res.json({ success: true, data: { potentialLoss: loss } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;


