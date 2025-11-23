# KiranaIQ Project Summary

## 📋 Overview

**KiranaIQ - The Profit Leak Detector** is a complete, working hackathon prototype that helps small retail stores (kirana stores) in India detect and prevent profit leaks through AI-powered expiry detection, credit risk management, and comprehensive profit leak reporting.

## 🎯 Core Features Implemented

### ✅ 1. Expiry Date Detection (OCR)
- Camera integration for product scanning
- Tesseract.js OCR for expiry date extraction
- Multiple date format recognition
- Real-time status calculation (expired, critical, near-expiry, safe)
- Smart discount recommendations based on days until expiry

### ✅ 2. Credit Risk Management
- Customer credit tracking
- AI-powered risk scoring (0-10 scale)
- High-risk customer identification
- Recovery step recommendations
- Total outstanding and recoverable amount calculations

### ✅ 3. Profit Leak Score
- Single number (0-100) health metric
- Color-coded status (excellent, good, warning, critical)
- Breakdown by category (expiry, credit, inventory)
- Real-time calculation

### ✅ 4. Daily Reports
- Comprehensive loss breakdown
- Expiry losses, credit losses, inventory losses
- Weekly trend visualization
- Actionable recommendations with potential savings
- Profit Leak Score tracking

### ✅ 5. Product Management
- Product listing with expiry status
- Color-coded alerts
- Product detail views
- Near-expiry and expired product filtering
- Potential loss calculations

## 🏗️ Technical Architecture

### Backend (Node.js/Express)
```
backend/
├── server.js          # Main server file
├── models/           # Data models (in-memory for demo)
│   ├── product.js
│   ├── credit.js
│   └── store.js
├── routes/           # API routes
│   ├── products.js
│   ├── credits.js
│   ├── reports.js
│   └── ocr.js        # OCR endpoint
└── uploads/          # Image uploads directory
```

**Key Technologies:**
- Express.js (REST API)
- Tesseract.js (OCR)
- Sharp (image processing)
- Multer (file uploads)

### Mobile App (React Native/Expo)
```
mobile/
├── App.js            # Main app with navigation
├── screens/          # All app screens
│   ├── DashboardScreen.js
│   ├── ProductsScreen.js
│   ├── CameraScreen.js
│   ├── ProductDetailScreen.js
│   ├── CreditsScreen.js
│   ├── CreditDetailScreen.js
│   └── ReportsScreen.js
└── app.json          # Expo configuration
```

**Key Technologies:**
- React Native with Expo
- React Navigation (Stack + Tabs)
- Expo Camera
- Axios (API calls)
- React Native Chart Kit

## 📊 API Endpoints

### Products
- `GET /api/products/:storeId` - List all products
- `POST /api/products` - Create product
- `GET /api/products/:storeId/alerts/near-expiry` - Near-expiry alerts
- `GET /api/products/:storeId/loss/potential` - Calculate loss

### Credits
- `GET /api/credits/:storeId` - List all credits
- `POST /api/credits` - Create credit
- `GET /api/credits/:storeId/alerts/high-risk` - High-risk credits
- `GET /api/credits/:storeId/summary/total` - Total outstanding

### Reports
- `GET /api/reports/:storeId/daily` - Daily report
- `GET /api/reports/:storeId/score` - Profit Leak Score

### OCR
- `POST /api/ocr/extract-expiry` - Extract expiry from image

## 🎨 UI/UX Features

- **Color-Coded Status**: Green (safe), Orange (warning), Red (critical)
- **Intuitive Navigation**: Bottom tabs + stack navigation
- **Real-time Updates**: Pull-to-refresh on all screens
- **Modern Design**: Clean, professional interface
- **Actionable Insights**: Clear recommendations with savings
- **Visualizations**: Charts and graphs for trends

## 📱 Screens

1. **Dashboard**: Profit Leak Score, quick stats, recommendations
2. **Products**: Product list, scanning, expiry alerts
3. **Credits**: Customer credits, risk scores, recovery steps
4. **Reports**: Comprehensive daily analysis with charts

## 🚀 Quick Start

```bash
# Backend
cd backend && npm install && npm start

# Mobile
cd mobile && npm install && npm start
```

See `QUICK_START.md` for detailed instructions.

## 📦 Demo Data

Pre-loaded sample data:
- 3 products (milk, bread, cola) with varying expiry dates
- 3 customer credits with different risk levels
- Realistic loss calculations

## 🎯 Hackathon Highlights

### What Makes It Impressive
1. ✅ **Working OCR**: Real expiry date detection
2. ✅ **AI Risk Scoring**: Intelligent credit assessment
3. ✅ **Profit Leak Score**: Unique health metric
4. ✅ **Complete Solution**: End-to-end working prototype
5. ✅ **Beautiful UI**: Professional, modern design
6. ✅ **Actionable Insights**: Clear recommendations

### Unique Selling Points
- **Focused Problem**: Expiry, credit, inventory mismatch
- **Clear ROI**: ₹299/month saves ₹3,000+ monthly
- **AI-Powered**: Not just data entry, real intelligence
- **Kirana-Specific**: Built for Indian retail context

## 📈 Business Model

- **Pricing**: ₹299-₹999/month per store
- **ROI**: 10x subscription cost in first month
- **Market**: 4-5 million kirana stores
- **Unit Economics**: LTV/CAC 6-9x

## 🔮 Future Enhancements

- Google Cloud Vision API for better OCR
- Barcode scanning for product identification
- WhatsApp integration for reminders
- Supplier analytics
- Multi-store support
- Cloud sync and backup

## 📝 Documentation

- `README.md` - Main documentation
- `SETUP.md` - Detailed setup guide
- `QUICK_START.md` - 5-minute quick start
- `DEMO_SCRIPT.md` - Hackathon presentation guide
- `backend/README.md` - Backend API docs
- `mobile/README.md` - Mobile app docs

## 🛠️ Tech Stack Summary

**Backend:**
- Node.js, Express.js
- Tesseract.js (OCR)
- Sharp (image processing)

**Mobile:**
- React Native, Expo
- React Navigation
- Expo Camera
- Axios, Chart Kit

**Storage:**
- In-memory (demo)
- Ready for MongoDB/PostgreSQL

## ✅ Checklist for Hackathon

- [x] Backend API complete
- [x] Mobile app complete
- [x] OCR integration working
- [x] All screens implemented
- [x] Demo data loaded
- [x] Documentation complete
- [x] Demo script ready
- [x] UI polished and professional

## 🎤 Presentation Tips

1. **Start with Problem**: Show the ₹1,860 loss
2. **Demo OCR**: Scan a product (or use demo)
3. **Show Risk Scores**: Highlight credit management
4. **End with Report**: Comprehensive analysis
5. **Emphasize ROI**: ₹299/month saves ₹3,000+

See `DEMO_SCRIPT.md` for full presentation guide.

---

**Status**: ✅ Complete and Ready for Hackathon

**Tagline**: *"We don't help you make more money. We help you stop losing it."*


