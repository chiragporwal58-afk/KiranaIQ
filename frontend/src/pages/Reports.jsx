import React, { useState, useEffect } from 'react';
import axios from 'axios';
import moment from 'moment';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { API_BASE_URL, STORE_ID } from '../App';
import Toast from '../components/Toast';
import './Reports.css';

const COLORS = ['#F44336', '#FF9800', '#2196F3', '#4CAF50'];

export default function Reports() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reports/${STORE_ID}/daily`);
      setReport(response.data.data);
    } catch (error) {
      showToast('Failed to load report', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadReport();
    setRefreshing(false);
    showToast('Report refreshed', 'success');
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Mock data for charts (in production, this would come from historical data)
  const chartData = [
    { day: 'Mon', loss: 850 },
    { day: 'Tue', loss: 920 },
    { day: 'Wed', loss: 780 },
    { day: 'Thu', loss: 950 },
    { day: 'Fri', loss: 1100 },
    { day: 'Sat', loss: 1200 },
    { day: 'Sun', loss: report?.totalPotentialLoss || 0 }
  ];

  const lossBreakdownData = report ? [
    { name: 'Expiry', value: report.losses.expiry.amount, color: '#F44336' },
    { name: 'Credit', value: report.losses.credit.amount, color: '#FF9800' },
    { name: 'Inventory', value: report.losses.inventory.amount, color: '#2196F3' }
  ] : [];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{payload[0].payload.day}</p>
          <p className="tooltip-value">₹{payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading report...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="empty-state-enhanced">
        <h3>No report data available</h3>
      </div>
    );
  }

  return (
    <div className="reports-page">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="page-header-enhanced">
        <div>
          <h1 className="page-title">Daily Report</h1>
          <p className="page-subtitle">{moment(report.date).format('DD MMMM YYYY')}</p>
        </div>
        <button className="btn-refresh" onClick={handleRefresh} disabled={refreshing}>
          <span className={refreshing ? 'spinning' : ''}>🔄</span>
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {/* Profit Leak Score - Enhanced */}
      <div className="score-section-enhanced">
        <div 
          className="score-card-large-enhanced"
          style={{
            borderColor: report.profitLeakScore < 30 ? '#4CAF50' :
                        report.profitLeakScore < 50 ? '#8BC34A' :
                        report.profitLeakScore < 70 ? '#FF9800' : '#F44336'
          }}
        >
          <div className="score-header-large">
            <div className="score-icon-container">
              <span className="score-icon-large">
                {report.profitLeakScore < 30 ? '🎯' :
                 report.profitLeakScore < 50 ? '✅' :
                 report.profitLeakScore < 70 ? '⚠️' : '🚨'}
              </span>
            </div>
            <div>
              <h2>Profit Leak Score</h2>
              <p className="score-subtitle-large">Store Health Indicator</p>
            </div>
          </div>
          
          <div className="score-display-large">
            <div 
              className="score-value-large"
              style={{
                color: report.profitLeakScore < 30 ? '#4CAF50' :
                       report.profitLeakScore < 50 ? '#8BC34A' :
                       report.profitLeakScore < 70 ? '#FF9800' : '#F44336'
              }}
            >
              {report.profitLeakScore}
              <span className="score-max-large">/100</span>
            </div>
            <div 
              className="score-status-large"
              style={{
                backgroundColor: report.profitLeakScore < 30 ? '#4CAF50' :
                                 report.profitLeakScore < 50 ? '#8BC34A' :
                                 report.profitLeakScore < 70 ? '#FF9800' : '#F44336'
              }}
            >
              {report.profitLeakScore < 30 ? 'EXCELLENT' :
               report.profitLeakScore < 50 ? 'GOOD' :
               report.profitLeakScore < 70 ? 'WARNING' : 'CRITICAL'}
            </div>
          </div>
          
          <div className="score-bar-container-large">
            <div className="score-bar-large">
              <div
                className="score-bar-fill-large"
                style={{
                  width: `${report.profitLeakScore}%`,
                  backgroundColor: report.profitLeakScore < 30 ? '#4CAF50' :
                                  report.profitLeakScore < 50 ? '#8BC34A' :
                                  report.profitLeakScore < 70 ? '#FF9800' : '#F44336',
                  boxShadow: `0 0 20px ${report.profitLeakScore < 30 ? '#4CAF50' :
                                            report.profitLeakScore < 50 ? '#8BC34A' :
                                            report.profitLeakScore < 70 ? '#FF9800' : '#F44336'}40`
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Total Loss - Enhanced */}
      <div className="total-loss-card-enhanced">
        <div className="total-loss-icon">💰</div>
        <div className="total-loss-content">
          <div className="total-loss-label">Total Potential Loss</div>
          <div className="total-loss-value">₹{report.totalPotentialLoss.toLocaleString()}</div>
          <div className="total-loss-subtext">
            Estimated loss if no action is taken today
          </div>
        </div>
      </div>

      {/* Loss Breakdown - Enhanced with Charts */}
      <div className="section-enhanced">
        <h2 className="section-title-enhanced">
          <span className="section-icon">📊</span>
          Loss Breakdown
        </h2>
        
        <div className="loss-breakdown-enhanced">
          <div className="loss-item-enhanced loss-expiry">
            <div className="loss-header-enhanced">
              <div className="loss-icon-wrapper-large">
                <span className="loss-icon-large">⏰</span>
              </div>
              <div className="loss-info-enhanced">
                <h3>Expiry Losses</h3>
                <div className="loss-amount-large">₹{report.losses.expiry.amount.toLocaleString()}</div>
              </div>
            </div>
            <div className="loss-details-enhanced">
              <div className="loss-detail-item-enhanced">
                <span className="detail-label">Items at Risk</span>
                <span className="detail-value-large">{report.losses.expiry.items}</span>
              </div>
              {report.losses.expiry.critical > 0 && (
                <div className="loss-detail-item-enhanced critical">
                  <span className="detail-label">Expired</span>
                  <span className="detail-value-large">{report.losses.expiry.critical}</span>
                </div>
              )}
            </div>
          </div>

          <div className="loss-item-enhanced loss-credit">
            <div className="loss-header-enhanced">
              <div className="loss-icon-wrapper-large">
                <span className="loss-icon-large">👥</span>
              </div>
              <div className="loss-info-enhanced">
                <h3>Credit Losses</h3>
                <div className="loss-amount-large">₹{report.losses.credit.amount.toLocaleString()}</div>
              </div>
            </div>
            <div className="loss-details-enhanced">
              <div className="loss-detail-item-enhanced">
                <span className="detail-label">Total Outstanding</span>
                <span className="detail-value-large">₹{report.losses.credit.totalOutstanding.toLocaleString()}</span>
              </div>
              <div className="loss-detail-item-enhanced">
                <span className="detail-label">High Risk Customers</span>
                <span className="detail-value-large">{report.losses.credit.highRiskCustomers}</span>
              </div>
            </div>
          </div>

          <div className="loss-item-enhanced loss-inventory">
            <div className="loss-header-enhanced">
              <div className="loss-icon-wrapper-large">
                <span className="loss-icon-large">📊</span>
              </div>
              <div className="loss-info-enhanced">
                <h3>Inventory Loss</h3>
                <div className="loss-amount-large">₹{report.losses.inventory.amount.toLocaleString()}</div>
              </div>
            </div>
            <div className="loss-details-enhanced">
              <div className="loss-detail-item-enhanced">
                <span className="detail-label">Slow Moving Items</span>
                <span className="detail-value-large">{report.losses.inventory.slowMovingItems}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Loss Breakdown Pie Chart */}
        {lossBreakdownData.length > 0 && (
          <div className="chart-container-enhanced">
            <h3 className="chart-title">Loss Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={lossBreakdownData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {lossBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Trend Chart - Enhanced */}
      <div className="section-enhanced">
        <h2 className="section-title-enhanced">
          <span className="section-icon">📈</span>
          Weekly Trend
        </h2>
        <div className="chart-container-enhanced">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis 
                dataKey="day" 
                stroke="#666"
                style={{ fontSize: '0.9rem' }}
              />
              <YAxis 
                stroke="#666"
                style={{ fontSize: '0.9rem' }}
                tickFormatter={(value) => `₹${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="loss" 
                stroke="#F44336" 
                strokeWidth={3}
                dot={{ fill: '#F44336', r: 6, strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recommendations - Enhanced */}
      {report.recommendations && report.recommendations.length > 0 && (
        <div className="section-enhanced">
          <h2 className="section-title-enhanced">
            <span className="section-icon">💡</span>
            Action Items
          </h2>
          <div className="recommendations-grid-enhanced">
            {report.recommendations.map((rec, index) => (
              <div
                key={index}
                className={`recommendation-card-enhanced ${rec.priority === 'high' ? 'high-priority' : ''}`}
              >
                <div className="recommendation-header-enhanced">
                  <div className={`recommendation-priority-badge ${rec.priority}`}>
                    {rec.priority === 'high' ? '🚨' : rec.priority === 'medium' ? '⚠️' : '💡'}
                  </div>
                  <div className="recommendation-content-enhanced">
                    <h3>{rec.title}</h3>
                    <p>{rec.description}</p>
                    <div className="recommendation-action-enhanced">
                      <span className="action-arrow">→</span>
                      {rec.action}
                    </div>
                    <div className="recommendation-savings-enhanced">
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
    </div>
  );
}
