import React, { useState, useEffect } from 'react';
import axios from 'axios';
import moment from 'moment';
import { API_BASE_URL, STORE_ID } from '../App';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import './Products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [nearExpiry, setNearExpiry] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'General',
    quantity: 1,
    expiryDate: '',
    purchasePrice: 0,
    sellingPrice: 0
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const [productsRes, nearExpiryRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/products/${STORE_ID}`),
        axios.get(`${API_BASE_URL}/products/${STORE_ID}/alerts/near-expiry?days=7`)
      ]);
      setProducts(productsRes.data.data);
      setNearExpiry(nearExpiryRes.data.data);
    } catch (error) {
      showToast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/products`, {
        ...formData,
        storeId: STORE_ID,
        expiryDate: new Date(formData.expiryDate).toISOString()
      });
      showToast('Product added successfully!', 'success');
      setShowAddForm(false);
      resetForm();
      loadProducts();
    } catch (error) {
      showToast('Failed to add product', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API_BASE_URL}/products/${id}`);
      showToast('Product deleted successfully', 'success');
      loadProducts();
    } catch (error) {
      showToast('Failed to delete product', 'error');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'General',
      quantity: 1,
      expiryDate: '',
      purchasePrice: 0,
      sellingPrice: 0
    });
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getStatusColor = (status) => {
    if (status === 'expired') return '#F44336';
    if (status === 'critical') return '#FF5722';
    if (status === 'near_expiry') return '#FF9800';
    return '#4CAF50';
  };

  const getStatusIcon = (status) => {
    if (status === 'expired') return '❌';
    if (status === 'critical') return '🚨';
    if (status === 'near_expiry') return '⚠️';
    return '✅';
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const days = Math.ceil((new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const getRecommendation = (product) => {
    const days = getDaysUntilExpiry(product.expiryDate);
    if (days < 0) return 'Product has expired. Write off immediately.';
    if (days <= 1) return 'CRITICAL: Expires today! Run 30% discount immediately.';
    if (days <= 3) return `URGENT: Expires in ${days} days. Run 20% discount from 4-6 PM today.`;
    if (days <= 7) return `Near expiry: ${days} days left. Consider 15% discount.`;
    return `Safe: ${days} days until expiry.`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="products-page">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="page-header-enhanced">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Manage inventory and track expiry dates</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
          <span>+</span>
          Add Product
        </button>
      </div>

      {nearExpiry.length > 0 && (
        <div className="alert-banner-enhanced">
          <span className="alert-icon">⚠️</span>
          <div className="alert-content">
            <strong>{nearExpiry.length} products expiring soon!</strong>
            <span>Take action to prevent losses</span>
          </div>
          <button className="alert-action" onClick={() => {
            const nearExpiryElement = document.querySelector('.products-grid');
            nearExpiryElement?.scrollIntoView({ behavior: 'smooth' });
          }}>
            View →
          </button>
        </div>
      )}

      <Modal
        isOpen={showAddForm}
        onClose={() => {
          setShowAddForm(false);
          resetForm();
        }}
        title="Add New Product"
        size="medium"
      >
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-grid">
            <div className="form-group-enhanced">
              <label>Product Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="e.g., Amul Milk Packet"
                required
                className="form-input"
              />
            </div>
            <div className="form-group-enhanced">
              <label>Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="form-input"
              >
                <option>Dairy</option>
                <option>Bakery</option>
                <option>Beverages</option>
                <option>Snacks</option>
                <option>General</option>
              </select>
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group-enhanced">
              <label>Quantity *</label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                min="1"
                required
                className="form-input"
              />
            </div>
            <div className="form-group-enhanced">
              <label>Expiry Date *</label>
              <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                required
                className="form-input"
              />
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group-enhanced">
              <label>Purchase Price (₹) *</label>
              <input
                type="number"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({...formData, purchasePrice: parseFloat(e.target.value)})}
                min="0"
                step="0.01"
                required
                className="form-input"
              />
            </div>
            <div className="form-group-enhanced">
              <label>Selling Price (₹) *</label>
              <input
                type="number"
                value={formData.sellingPrice}
                onChange={(e) => setFormData({...formData, sellingPrice: parseFloat(e.target.value)})}
                min="0"
                step="0.01"
                required
                className="form-input"
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => {
              setShowAddForm(false);
              resetForm();
            }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Product
            </button>
          </div>
        </form>
      </Modal>

      {selectedProduct && (
        <Modal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          title={selectedProduct.name}
          size="medium"
        >
          <div className="product-detail-modal">
            <div className="detail-section">
              <div className="detail-item">
                <span className="detail-label">Category</span>
                <span className="detail-value">{selectedProduct.category}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Quantity</span>
                <span className="detail-value">{selectedProduct.quantity} units</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Expiry Date</span>
                <span className="detail-value">{moment(selectedProduct.expiryDate).format('DD MMMM YYYY')}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Days Until Expiry</span>
                <span className={`detail-value ${getDaysUntilExpiry(selectedProduct.expiryDate) <= 7 ? 'warning' : ''}`}>
                  {getDaysUntilExpiry(selectedProduct.expiryDate) < 0 
                    ? 'Expired' 
                    : `${getDaysUntilExpiry(selectedProduct.expiryDate)} days`}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Total Value</span>
                <span className="detail-value">₹{selectedProduct.quantity * selectedProduct.purchasePrice}</span>
              </div>
            </div>
            <div className="recommendation-section">
              <h3>Recommendation</h3>
              <p>{getRecommendation(selectedProduct)}</p>
            </div>
          </div>
        </Modal>
      )}

      <div className="products-grid">
        {products.map((product) => {
          const daysUntil = getDaysUntilExpiry(product.expiryDate);
          const statusColor = getStatusColor(product.status);
          
          return (
            <div 
              key={product.id} 
              className="product-card-enhanced"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="product-header-enhanced">
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                </div>
                <div 
                  className="status-badge-enhanced" 
                  style={{ backgroundColor: `${statusColor}20`, borderColor: statusColor }}
                >
                  <span className="status-icon">{getStatusIcon(product.status)}</span>
                  <span className="status-text">
                    {product.status === 'expired' ? 'EXPIRED' :
                     product.status === 'critical' ? 'CRITICAL' :
                     product.status === 'near_expiry' ? 'NEAR EXPIRY' : 'SAFE'}
                  </span>
                </div>
              </div>
              
              <div className="product-details-enhanced">
                <div className="detail-row-enhanced">
                  <span className="detail-label">Quantity</span>
                  <strong className="detail-value">{product.quantity} units</strong>
                </div>
                <div className="detail-row-enhanced">
                  <span className="detail-label">Expiry</span>
                  <strong className="detail-value" style={{ color: statusColor }}>
                    {moment(product.expiryDate).format('DD MMM YYYY')}
                    {daysUntil >= 0 ? ` (${daysUntil}d)` : ' (Expired)'}
                  </strong>
                </div>
                <div className="detail-row-enhanced">
                  <span className="detail-label">Value</span>
                  <strong className="detail-value">₹{product.quantity * product.purchasePrice}</strong>
                </div>
              </div>

              <div className="product-actions-enhanced">
                <button
                  className="btn-action btn-view"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(product);
                  }}
                >
                  View Details
                </button>
                <button
                  className="btn-action btn-delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(product.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {products.length === 0 && (
        <div className="empty-state-enhanced">
          <div className="empty-icon-wrapper">
            <span className="empty-icon">📦</span>
          </div>
          <h3>No products found</h3>
          <p>Start by adding your first product to track expiry dates</p>
          <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
            Add Your First Product
          </button>
        </div>
      )}
    </div>
  );
}
