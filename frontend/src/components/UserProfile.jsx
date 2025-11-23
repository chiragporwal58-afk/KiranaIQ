import React, { useState, useRef, useEffect } from 'react';
import './UserProfile.css';

export default function UserProfile() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // User data - in production, this would come from auth context
  const user = {
    name: 'Raju Kumar',
    email: 'raju@kiranastore.com',
    storeName: 'Raju Kirana Store',
    phone: '+91 9876543210',
    avatar: '👤', // In production, this would be an image URL
    role: 'Store Owner',
    joinDate: '2024-01-15',
    plan: 'Premium',
    storeId: 'store1'
  };

  const handleMenuClick = (action) => {
    setIsOpen(false);
    // Handle menu actions
    switch(action) {
      case 'settings':
        console.log('Opening settings...');
        break;
      case 'analytics':
        console.log('Opening analytics...');
        break;
      case 'subscription':
        console.log('Opening subscription...');
        break;
      case 'help':
        console.log('Opening help...');
        break;
      case 'logout':
        if (window.confirm('Are you sure you want to logout?')) {
          console.log('Logging out...');
          // Handle logout
        }
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="user-profile-container" ref={dropdownRef}>
      <div 
        className="user-profile-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="user-avatar">
          {user.avatar}
        </div>
        <div className="user-info">
          <span className="user-name">{user.name}</span>
          <span className="user-role">{user.role}</span>
        </div>
        <span className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </div>

      {isOpen && (
        <div className="user-profile-dropdown">
          <div className="dropdown-header">
            <div className="dropdown-avatar-large">
              {user.avatar}
            </div>
            <div className="dropdown-user-details">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span className="user-badge">{user.role}</span>
            </div>
          </div>

          <div className="dropdown-divider"></div>

          <div className="dropdown-menu">
            <div className="menu-section">
              <div className="menu-item">
                <span className="menu-icon">🏪</span>
                <div className="menu-content">
                  <span className="menu-label">Store Name</span>
                  <span className="menu-value">{user.storeName}</span>
                </div>
              </div>
              <div className="menu-item">
                <span className="menu-icon">📱</span>
                <div className="menu-content">
                  <span className="menu-label">Phone</span>
                  <span className="menu-value">{user.phone}</span>
                </div>
              </div>
              <div className="menu-item">
                <span className="menu-icon">📅</span>
                <div className="menu-content">
                  <span className="menu-label">Member Since</span>
                  <span className="menu-value">
                    {new Date(user.joinDate).toLocaleDateString('en-US', { 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
              </div>
            </div>

            <div className="dropdown-divider"></div>

            <div className="menu-section">
              <button 
                className="menu-button"
                onClick={() => handleMenuClick('settings')}
              >
                <span className="menu-icon">⚙️</span>
                <span>Settings</span>
                <span className="menu-arrow">→</span>
              </button>
              <button 
                className="menu-button"
                onClick={() => handleMenuClick('analytics')}
              >
                <span className="menu-icon">📊</span>
                <span>Analytics</span>
                <span className="menu-arrow">→</span>
              </button>
              <button 
                className="menu-button"
                onClick={() => handleMenuClick('subscription')}
              >
                <span className="menu-icon">💳</span>
                <span>Subscription</span>
                <span className="subscription-badge">{user.plan}</span>
                <span className="menu-arrow">→</span>
              </button>
              <button 
                className="menu-button"
                onClick={() => handleMenuClick('help')}
              >
                <span className="menu-icon">❓</span>
                <span>Help & Support</span>
                <span className="menu-arrow">→</span>
              </button>
            </div>

            <div className="dropdown-divider"></div>

            <div className="menu-section">
              <button 
                className="menu-button logout"
                onClick={() => handleMenuClick('logout')}
              >
                <span className="menu-icon">🚪</span>
                <span>Logout</span>
                <span className="menu-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

