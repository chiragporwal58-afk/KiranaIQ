import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { API_BASE_URL, STORE_ID } from '../App';
import Toast from '../components/Toast';
import './Dashboard.css';

export default function Dashboard() {
  const [profitLeakScore, setProfitLeakScore] = useState(0);
  const [scoreStatus, setScoreStatus] = useState('good');
  const [dailyReport, setDailyReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [scoreRes, reportRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/reports/${STORE_ID}/score`),
        axios.get(`${API_BASE_URL}/reports/${STORE_ID}/daily`)
      ]);
      
      setProfitLeakScore(scoreRes.data.data.score);
      setScoreStatus(scoreRes.data.data.status);
      setDailyReport(reportRes.data.data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      showToast('Failed to load dashboard data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
    showToast('Dashboard refreshed', 'success');
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getScoreColor = () => {
    if (scoreStatus === 'excellent') return '#4CAF50';
    if (scoreStatus === 'good') return '#8BC34A';
    if (scoreStatus === 'warning') return '#FF9800';
    if (scoreStatus === 'critical') return '#F44336';
    return '#9E9E9E';
  };

  const getScoreIcon = () => {
    if (scoreStatus === 'excellent') return '🎯';
    if (scoreStatus === 'good') return '✅';
    if (scoreStatus === 'warning') return '⚠️';
    if (scoreStatus === 'critical') return '🚨';
    return '📊';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header with Refresh */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Profit Leak Detector</p>
        </div>
        <button className="btn-refresh" onClick={handleRefresh} disabled={refreshing}>
          <span className={refreshing ? 'spinning' : ''}>🔄</span>
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {/* Profit Leak Score Card - Enhanced */}
      <div className="score-card-enhanced" style={{ borderColor: getScoreColor() }}>
        <div className="score-header-enhanced">
          <div className="score-icon-wrapper" style={{ backgroundColor: `${getScoreColor()}20` }}>
            <span className="score-icon-large">{getScoreIcon()}</span>
          </div>
          <div>
            <h2 className="score-label">Profit Leak Score</h2>
            <p className="score-subtitle">Store Health Indicator</p>
          </div>
        </div>
        
        <div className="score-display">
          <div className="score-value-enhanced" style={{ color: getScoreColor() }}>
            {profitLeakScore}
            <span className="score-max">/100</span>
          </div>
          <div className="score-status-badge" style={{ backgroundColor: getScoreColor() }}>
            {scoreStatus.toUpperCase()}
          </div>
        </div>
        
        <div className="score-bar-container">
          <div className="score-bar-enhanced">
            <div
              className="score-bar-fill-enhanced"
              style={{
                width: `${profitLeakScore}%`,
                backgroundColor: getScoreColor(),
                boxShadow: `0 0 20px ${getScoreColor()}40`
              }}
            />
          </div>
          <div className="score-message-enhanced">
            {profitLeakScore < 30 ? '🎉 Excellent! Your store is running efficiently.' :
             profitLeakScore < 50 ? '✅ Good performance. Minor optimizations can improve profits.' :
             profitLeakScore < 70 ? '⚠️ Warning: Some profit leaks detected. Take action soon.' :
             '🚨 Critical: Significant profit leaks. Immediate action required.'}
          </div>
        </div>
      </div>

      {/* Quick Stats Grid - Enhanced */}
      {dailyReport && (
        <>
          <div className="stats-grid-enhanced">
            <div className="stat-card-enhanced stat-danger">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">⚠️</span>
              </div>
              <div className="stat-content">
                <div className="stat-value">₹{dailyReport.totalPotentialLoss.toLocaleString()}</div>
                <div className="stat-label">Potential Loss</div>
                <div className="stat-trend">Today</div>
              </div>
            </div>
            
            <div className="stat-card-enhanced stat-warning">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">📦</span>
              </div>
              <div className="stat-content">
                <div className="stat-value">{dailyReport.losses.expiry.items}</div>
                <div className="stat-label">Near Expiry Items</div>
                <div className="stat-trend">
                  {dailyReport.losses.expiry.critical > 0 && 
                    `${dailyReport.losses.expiry.critical} expired`}
                </div>
              </div>
            </div>
            
            <div className="stat-card-enhanced stat-info">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">💰</span>
              </div>
              <div className="stat-content">
                <div className="stat-value">₹{dailyReport.losses.credit.totalOutstanding.toLocaleString()}</div>
                <div className="stat-label">Outstanding Credits</div>
                <div className="stat-trend">
                  {dailyReport.losses.credit.highRiskCustomers} high-risk
                </div>
              </div>
            </div>
            
            <div className="stat-card-enhanced stat-success">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">💡</span>
              </div>
              <div className="stat-content">
                <div className="stat-value">{dailyReport.recommendations?.length || 0}</div>
                <div className="stat-label">Action Items</div>
                <div className="stat-trend">Available</div>
              </div>
            </div>
          </div>

          {/* Loss Breakdown - Enhanced */}
          <div className="section-enhanced">
            <h2 className="section-title-enhanced">
              <span className="section-icon">📊</span>
              Loss Breakdown
            </h2>
            <div className="loss-cards-enhanced">
              <div className="loss-card-enhanced loss-expiry">
                <div className="loss-header-enhanced">
                  <div className="loss-icon-wrapper">
                    <span className="loss-icon">⏰</span>
                  </div>
                  <div className="loss-info">
                    <h3>Expiry Losses</h3>
                    <div className="loss-amount">₹{dailyReport.losses.expiry.amount.toLocaleString()}</div>
                  </div>
                </div>
                <div className="loss-details-enhanced">
                  <div className="loss-detail-item">
                    <span className="detail-label">Items at Risk</span>
                    <span className="detail-value">{dailyReport.losses.expiry.items}</span>
                  </div>
                  {dailyReport.losses.expiry.critical > 0 && (
                    <div className="loss-detail-item critical">
                      <span className="detail-label">Expired</span>
                      <span className="detail-value">{dailyReport.losses.expiry.critical}</span>
                    </div>
                  )}
                </div>
                <Link to="/products" className="loss-action-link">
                  View Products →
                </Link>
              </div>

              <div className="loss-card-enhanced loss-credit">
                <div className="loss-header-enhanced">
                  <div className="loss-icon-wrapper">
                    <span className="loss-icon">👥</span>
                  </div>
                  <div className="loss-info">
                    <h3>Credit Losses</h3>
                    <div className="loss-amount">₹{dailyReport.losses.credit.amount.toLocaleString()}</div>
                  </div>
                </div>
                <div className="loss-details-enhanced">
                  <div className="loss-detail-item">
                    <span className="detail-label">Total Outstanding</span>
                    <span className="detail-value">₹{dailyReport.losses.credit.totalOutstanding.toLocaleString()}</span>
                  </div>
                  <div className="loss-detail-item">
                    <span className="detail-label">High Risk Customers</span>
                    <span className="detail-value">{dailyReport.losses.credit.highRiskCustomers}</span>
                  </div>
                </div>
                <Link to="/credits" className="loss-action-link">
                  Manage Credits →
                </Link>
              </div>

              <div className="loss-card-enhanced loss-inventory">
                <div className="loss-header-enhanced">
                  <div className="loss-icon-wrapper">
                    <span className="loss-icon">📊</span>
                  </div>
                  <div className="loss-info">
                    <h3>Inventory Loss</h3>
                    <div className="loss-amount">₹{dailyReport.losses.inventory.amount.toLocaleString()}</div>
                  </div>
                </div>
                <div className="loss-details-enhanced">
                  <div className="loss-detail-item">
                    <span className="detail-label">Slow Moving Items</span>
                    <span className="detail-value">{dailyReport.losses.inventory.slowMovingItems}</span>
                  </div>
                </div>
                <Link to="/products" className="loss-action-link">
                  Optimize Inventory →
                </Link>
              </div>
            </div>
          </div>

          {/* Recommendations - Enhanced */}
          {dailyReport.recommendations && dailyReport.recommendations.length > 0 && (
            <div className="section-enhanced">
              <h2 className="section-title-enhanced">
                <span className="section-icon">💡</span>
                Action Items
              </h2>
              <div className="recommendations-grid">
                {dailyReport.recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className={`recommendation-card-enhanced ${rec.priority === 'high' ? 'high-priority' : ''}`}
                  >
                    <div className="recommendation-header-enhanced">
                      <div className={`recommendation-priority ${rec.priority}`}>
                        {rec.priority === 'high' ? '🚨' : rec.priority === 'medium' ? '⚠️' : '💡'}
                      </div>
                      <div className="recommendation-content">
                        <h3>{rec.title}</h3>
                        <p>{rec.description}</p>
                        <div className="recommendation-action">
                          <span className="action-arrow">→</span>
                          {rec.action}
                        </div>
                        <div className="recommendation-savings">
                          <span className="savings-label">Potential Savings:</span>
                          <span className="savings-amount">₹{rec.potentialSavings.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Quick Actions - Enhanced */}
      <div className="section-enhanced">
        <h2 className="section-title-enhanced">
          <span className="section-icon">⚡</span>
          Quick Actions
        </h2>
        <div className="action-buttons-enhanced">
          <Link to="/products" className="action-btn-enhanced">
            <div className="action-icon-wrapper">
              <span className="action-icon">📦</span>
            </div>
            <div className="action-content">
              <h3>Manage Products</h3>
              <p>Add, view, and track products</p>
            </div>
            <span className="action-arrow">→</span>
          </Link>
          
          <Link to="/credits" className="action-btn-enhanced">
            <div className="action-icon-wrapper">
              <span className="action-icon">💰</span>
            </div>
            <div className="action-content">
              <h3>Customer Credits</h3>
              <p>Track and recover credits</p>
            </div>
            <span className="action-arrow">→</span>
          </Link>
          
          <Link to="/reports" className="action-btn-enhanced">
            <div className="action-icon-wrapper">
              <span className="action-icon">📊</span>
            </div>
            <div className="action-content">
              <h3>Full Report</h3>
              <p>Detailed analysis & insights</p>
            </div>
            <span className="action-arrow">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
