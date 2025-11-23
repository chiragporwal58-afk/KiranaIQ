const express = require('express');
const router = express.Router();
const Product = require('../models/product');
const Credit = require('../models/credit');
const moment = require('moment');

// Get daily profit leak report
router.get('/:storeId/daily', (req, res) => {
  try {
    const { storeId } = req.params;
    
    // Calculate expiry losses
    const nearExpiryProducts = Product.getNearExpiry(storeId, 7);
    const expiredProducts = Product.getExpired(storeId);
    const expiryLoss = Product.calculatePotentialLoss(storeId);
    
    // Calculate credit losses
    const totalOutstanding = Credit.getTotalOutstanding(storeId);
    const recoverableAmount = Credit.getRecoverableAmount(storeId);
    const creditLoss = totalOutstanding - recoverableAmount;
    
    // Calculate inventory mismatch (simplified - based on slow-moving items)
    const allProducts = Product.getAll(storeId);
    const slowMoving = allProducts.filter(p => {
      const daysSincePurchase = Math.ceil((new Date() - new Date(p.createdAt)) / (1000 * 60 * 60 * 24));
      return daysSincePurchase > 14 && p.quantity > 10; // More than 2 weeks old and high quantity
    });
    const inventoryLoss = slowMoving.reduce((sum, p) => {
      return sum + (p.quantity * p.purchasePrice * 0.3); // 30% of stuck capital
    }, 0);
    
    const totalLoss = expiryLoss + creditLoss + Math.round(inventoryLoss);
    
    // Profit Leak Score (0-100, lower is better)
    const profitLeakScore = Math.min(100, Math.max(0, 
      (expiryLoss / 1000) * 30 + 
      (creditLoss / 1000) * 40 + 
      (inventoryLoss / 1000) * 30
    ));
    
    const report = {
      date: moment().format('YYYY-MM-DD'),
      profitLeakScore: Math.round(profitLeakScore),
      losses: {
        expiry: {
          amount: expiryLoss,
          items: nearExpiryProducts.length + expiredProducts.length,
          critical: expiredProducts.length
        },
        credit: {
          amount: Math.round(creditLoss),
          totalOutstanding: totalOutstanding,
          highRiskCustomers: Credit.getHighRisk(storeId).length
        },
        inventory: {
          amount: Math.round(inventoryLoss),
          slowMovingItems: slowMoving.length
        }
      },
      totalPotentialLoss: totalLoss,
      recommendations: generateRecommendations(storeId, expiryLoss, creditLoss, inventoryLoss)
    };
    
    res.json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get profit leak score
router.get('/:storeId/score', (req, res) => {
  try {
    const { storeId } = req.params;
    const expiryLoss = Product.calculatePotentialLoss(storeId);
    const totalOutstanding = Credit.getTotalOutstanding(storeId);
    const recoverableAmount = Credit.getRecoverableAmount(storeId);
    const creditLoss = totalOutstanding - recoverableAmount;
    
    const score = Math.min(100, Math.max(0, 
      (expiryLoss / 1000) * 30 + 
      (creditLoss / 1000) * 40
    ));
    
    let status = 'excellent';
    if (score > 70) status = 'critical';
    else if (score > 50) status = 'warning';
    else if (score > 30) status = 'good';
    
    res.json({ 
      success: true, 
      data: { 
        score: Math.round(score),
        status,
        message: getScoreMessage(score)
      } 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

function generateRecommendations(storeId, expiryLoss, creditLoss, inventoryLoss) {
  const recommendations = [];
  
  const nearExpiry = Product.getNearExpiry(storeId, 3);
  if (nearExpiry.length > 0) {
    recommendations.push({
      type: 'expiry',
      priority: 'high',
      title: 'Discount Near-Expiry Products',
      description: `${nearExpiry.length} products expiring in 3 days. Run 20% discount from 4-6 PM today.`,
      action: `Discount ${nearExpiry.map(p => p.name).join(', ')}`,
      potentialSavings: Math.round(expiryLoss * 0.6)
    });
  }
  
  const highRiskCredits = Credit.getHighRisk(storeId);
  if (highRiskCredits.length > 0) {
    recommendations.push({
      type: 'credit',
      priority: 'high',
      title: 'Recover Overdue Credits',
      description: `${highRiskCredits.length} customers with high-risk credits. Send reminders and recovery steps.`,
      action: `Contact: ${highRiskCredits.map(c => c.customerName).join(', ')}`,
      potentialSavings: Math.round(creditLoss * 0.6)
    });
  }
  
  if (inventoryLoss > 500) {
    recommendations.push({
      type: 'inventory',
      priority: 'medium',
      title: 'Optimize Slow-Moving Inventory',
      description: 'Several products are stuck in inventory. Consider bundle offers or supplier returns.',
      action: 'Review inventory turnover',
      potentialSavings: Math.round(inventoryLoss * 0.3)
    });
  }
  
  return recommendations;
}

function getScoreMessage(score) {
  if (score < 20) return 'Excellent! Your store is running efficiently.';
  if (score < 40) return 'Good performance. Minor optimizations can improve profits.';
  if (score < 60) return 'Warning: Some profit leaks detected. Take action soon.';
  if (score < 80) return 'Critical: Significant profit leaks. Immediate action required.';
  return 'Urgent: Major profit leaks detected. Review all recommendations.';
}

module.exports = router;


