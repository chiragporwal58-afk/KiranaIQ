import React, { useState, useEffect } from 'react';
import axios from 'axios';
import moment from 'moment';
import { API_BASE_URL, STORE_ID } from '../App';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import './Credits.css';

export default function Credits() {
  const [credits, setCredits] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCredit, setSelectedCredit] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    customerName: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    phone: '',
    notes: ''
  });

  useEffect(() => {
    loadCredits();
  }, []);

  const loadCredits = async () => {
    try {
      const [creditsRes, summaryRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/credits/${STORE_ID}`),
        axios.get(`${API_BASE_URL}/credits/${STORE_ID}/summary/total`)
      ]);
      setCredits(creditsRes.data.data);
      setSummary(summaryRes.data.data);
    } catch (error) {
      showToast('Failed to load credits', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/credits`, {
        ...formData,
        storeId: STORE_ID,
        date: new Date(formData.date).toISOString()
      });
      showToast('Credit added successfully!', 'success');
      setShowAddForm(false);
      resetForm();
      loadCredits();
    } catch (error) {
      showToast('Failed to add credit', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this credit?')) return;
    try {
      await axios.delete(`${API_BASE_URL}/credits/${id}`);
      showToast('Credit deleted successfully', 'success');
      loadCredits();
    } catch (error) {
      showToast('Failed to delete credit', 'error');
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await axios.put(`${API_BASE_URL}/credits/${id}`, { status: 'paid' });
      showToast('Credit marked as paid!', 'success');
      loadCredits();
    } catch (error) {
      showToast('Failed to update credit', 'error');
    }
  };

  const sendWhatsAppMessage = (credit) => {
    if (!credit.phone) {
      showToast('Phone number not available', 'warning');
      return;
    }
    
    const phone = credit.phone.replace(/[^0-9]/g, ''); // Remove non-digits
    const message = encodeURIComponent(
      `Namaste ${credit.customerName},\n\n` +
      `You have an outstanding credit of ₹${credit.amount} from our store.\n\n` +
      `Credit Date: ${moment(credit.date).format('DD MMM YYYY')}\n` +
      `Days Since: ${Math.ceil((new Date() - new Date(credit.date)) / (1000 * 60 * 60 * 24))} days\n\n` +
      `Please clear your dues at your earliest convenience.\n\n` +
      `Thank you!`
    );
    
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    showToast('Opening WhatsApp...', 'info');
  };

  const resetForm = () => {
    setFormData({
      customerName: '',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      phone: '',
      notes: ''
    });
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getRiskColor = (riskScore) => {
    if (riskScore >= 7) return '#F44336';
    if (riskScore >= 5) return '#FF9800';
    return '#4CAF50';
  };

  const getRiskLabel = (riskScore) => {
    if (riskScore >= 7) return 'High Risk';
    if (riskScore >= 5) return 'Medium Risk';
    return 'Low Risk';
  };

  const getDaysSince = (date) => {
    return Math.ceil((new Date() - new Date(date)) / (1000 * 60 * 60 * 24));
  };

  const getRecoverySteps = (credit) => {
    const days = getDaysSince(credit.date);
    if (days > 45) {
      return [
        'Send immediate reminder via WhatsApp/SMS',
        'Offer payment plan if customer is facing difficulties',
        'Consider visiting customer in person',
        'If no response, consider involving local mediator'
      ];
    } else if (days > 30) {
      return [
        'Send friendly reminder via WhatsApp',
        'Call customer to discuss payment',
        'Offer flexible payment options'
      ];
    } else {
      return [
        'Send gentle reminder before due date',
        'Maintain good relationship with customer'
      ];
    }
  };

  const highRiskCredits = credits.filter(c => c.riskScore >= 6);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading credits...</p>
      </div>
    );
  }

  return (
    <div className="credits-page">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="page-header-enhanced">
        <div>
          <h1 className="page-title">Customer Credits</h1>
          <p className="page-subtitle">Track and manage customer credit accounts</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
          <span>+</span>
          Add Credit
        </button>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="summary-cards-enhanced">
          <div className="summary-card-enhanced summary-primary">
            <div className="summary-icon-wrapper">
              <span className="summary-icon">💰</span>
            </div>
            <div className="summary-content">
              <div className="summary-label">Total Outstanding</div>
              <div className="summary-value">₹{summary.totalOutstanding.toLocaleString()}</div>
            </div>
          </div>
          {highRiskCredits.length > 0 && (
            <div className="summary-card-enhanced summary-danger">
              <div className="summary-icon-wrapper">
                <span className="summary-icon">🚨</span>
              </div>
              <div className="summary-content">
                <div className="summary-label">High Risk Credits</div>
                <div className="summary-value">{highRiskCredits.length} customers</div>
              </div>
            </div>
          )}
        </div>
      )}

      {highRiskCredits.length > 0 && (
        <div className="alert-banner-enhanced alert-danger">
          <span className="alert-icon">⚠️</span>
          <div className="alert-content">
            <strong>{highRiskCredits.length} high-risk credit(s) need immediate attention</strong>
            <span>Take action to recover outstanding amounts</span>
          </div>
        </div>
      )}

      {/* Add Credit Modal */}
      <Modal
        isOpen={showAddForm}
        onClose={() => {
          setShowAddForm(false);
          resetForm();
        }}
        title="Add New Credit"
        size="medium"
      >
        <form onSubmit={handleSubmit} className="credit-form">
          <div className="form-grid">
            <div className="form-group-enhanced">
              <label>Customer Name *</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                placeholder="e.g., Ramesh Kumar"
                required
                className="form-input"
              />
            </div>
            <div className="form-group-enhanced">
              <label>Phone Number (for WhatsApp) *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="+91 9876543210"
                required
                className="form-input"
              />
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group-enhanced">
              <label>Amount (₹) *</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value)})}
                min="0"
                step="0.01"
                required
                className="form-input"
              />
            </div>
            <div className="form-group-enhanced">
              <label>Credit Date *</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                required
                className="form-input"
              />
            </div>
          </div>
          <div className="form-group-enhanced">
            <label>Notes (Optional)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              rows="3"
              placeholder="Additional notes about this credit..."
              className="form-input"
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => {
              setShowAddForm(false);
              resetForm();
            }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Credit
            </button>
          </div>
        </form>
      </Modal>

      {/* Credit Detail Modal */}
      {selectedCredit && (
        <Modal
          isOpen={!!selectedCredit}
          onClose={() => setSelectedCredit(null)}
          title={`Credit Details - ${selectedCredit.customerName}`}
          size="medium"
        >
          <div className="credit-detail-modal">
            <div className="detail-section">
              <div className="detail-item">
                <span className="detail-label">Customer Name</span>
                <span className="detail-value">{selectedCredit.customerName}</span>
              </div>
              {selectedCredit.phone && (
                <div className="detail-item">
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">{selectedCredit.phone}</span>
                </div>
              )}
              <div className="detail-item">
                <span className="detail-label">Amount</span>
                <span className="detail-value amount-highlight">₹{selectedCredit.amount.toLocaleString()}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Credit Date</span>
                <span className="detail-value">{moment(selectedCredit.date).format('DD MMMM YYYY')}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Days Since</span>
                <span className={`detail-value ${getDaysSince(selectedCredit.date) > 30 ? 'warning' : ''}`}>
                  {getDaysSince(selectedCredit.date)} days
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Risk Score</span>
                <span 
                  className="detail-value risk-score"
                  style={{ color: getRiskColor(selectedCredit.riskScore) }}
                >
                  {selectedCredit.riskScore}/10 - {getRiskLabel(selectedCredit.riskScore)}
                </span>
              </div>
              {selectedCredit.notes && (
                <div className="detail-item notes-item">
                  <span className="detail-label">Notes</span>
                  <span className="detail-value">{selectedCredit.notes}</span>
                </div>
              )}
            </div>
            
            <div className="recovery-steps-section">
              <h3>Recovery Steps</h3>
              <ul className="recovery-steps-list">
                {getRecoverySteps(selectedCredit).map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="modal-actions">
              {selectedCredit.phone && (
                <button
                  className="btn btn-whatsapp"
                  onClick={() => {
                    sendWhatsAppMessage(selectedCredit);
                    setSelectedCredit(null);
                  }}
                >
                  💬 Send WhatsApp
                </button>
              )}
              <button
                className="btn btn-success"
                onClick={() => {
                  handleMarkPaid(selectedCredit.id);
                  setSelectedCredit(null);
                }}
              >
                ✓ Mark as Paid
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Credits List */}
      <div className="credits-list-enhanced">
        {credits.map((credit) => {
          const daysSince = getDaysSince(credit.date);
          const riskColor = getRiskColor(credit.riskScore);
          
          return (
            <div 
              key={credit.id} 
              className="credit-card-enhanced"
              onClick={() => setSelectedCredit(credit)}
            >
              <div className="credit-header-enhanced">
                <div className="credit-info">
                  <h3>{credit.customerName}</h3>
                  <p className="credit-meta">
                    {moment(credit.date).format('DD MMM YYYY')} • {daysSince} days ago
                  </p>
                </div>
                <div 
                  className="risk-badge-enhanced" 
                  style={{ 
                    backgroundColor: `${riskColor}20`, 
                    borderColor: riskColor,
                    color: riskColor
                  }}
                >
                  <span className="risk-score-display">{credit.riskScore}/10</span>
                </div>
              </div>
              
              <div className="credit-body-enhanced">
                <div className="amount-display">
                  <span className="amount-label">Outstanding</span>
                  <span className="amount-value">₹{credit.amount.toLocaleString()}</span>
                </div>
                
                <div className="status-row">
                  <span className={`status-badge ${credit.status === 'overdue' ? 'overdue' : 'pending'}`}>
                    {credit.status.toUpperCase()}
                  </span>
                  <span className="risk-label">{getRiskLabel(credit.riskScore)}</span>
                </div>

                {credit.phone && (
                  <div className="phone-display">
                    <span className="phone-icon">📱</span>
                    <span>{credit.phone}</span>
                  </div>
                )}

                {credit.notes && (
                  <div className="notes-preview">
                    <strong>Note:</strong> {credit.notes}
                  </div>
                )}
              </div>

              <div className="credit-actions-enhanced">
                {credit.phone && (
                  <button
                    className="btn-action btn-whatsapp-action"
                    onClick={(e) => {
                      e.stopPropagation();
                      sendWhatsAppMessage(credit);
                    }}
                    title="Send WhatsApp reminder"
                  >
                    💬 WhatsApp
                  </button>
                )}
                <button
                  className="btn-action btn-view"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCredit(credit);
                  }}
                >
                  View Details
                </button>
                <button
                  className="btn-action btn-success-action"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMarkPaid(credit.id);
                  }}
                >
                  ✓ Paid
                </button>
                <button
                  className="btn-action btn-delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(credit.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {credits.length === 0 && (
        <div className="empty-state-enhanced">
          <div className="empty-icon-wrapper">
            <span className="empty-icon">💰</span>
          </div>
          <h3>No credits found</h3>
          <p>Start by adding your first customer credit</p>
          <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
            Add Your First Credit
          </button>
        </div>
      )}
    </div>
  );
}
