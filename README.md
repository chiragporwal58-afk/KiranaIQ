# KiranaIQ - The Profit Leak Detector 🛒

> "We don't help you make more money. We help you stop losing it."

KiranaIQ is an AI-powered solution designed to help small retail stores (kirana stores) in India detect and prevent profit leaks through:
- **Expiry Date Detection**: AI-powered OCR to scan and track product expiry dates
- **Credit Risk Management**: Track customer credits and identify high-risk accounts
- **Profit Leak Reports**: Daily summaries of potential losses with actionable recommendations
- **WhatsApp Integration**: Send credit reminders directly via WhatsApp

## 🎯 Problem Statement

Kirana stores operate on thin margins (2-8%) but lose significant profits through:
1. **Expiry Losses**: Products expiring unnoticed, especially perishables like milk, bread, chips
2. **Credit Losses**: Overdue customer credits tying up capital
3. **Inventory Mismatch**: Overstocking slow items or understocking high-demand products

## ✨ Solution Features

### 1. Expiry Date Scanner
- Take a photo of product shelf → AI detects expiry dates
- Real-time alerts for products nearing expiry
- Smart discount recommendations based on days until expiry

### 2. Credit Risk Dashboard
- Track all customer credits
- AI-powered risk scoring (0-10 scale)
- Recovery recommendations for overdue accounts
- WhatsApp integration for reminders

### 3. Profit Leak Score
- Single number (0-100) showing store health
- Lower score = better performance
- Breakdown by category (expiry, credit, inventory)

### 4. Daily Reports
- Comprehensive loss breakdown
- Actionable recommendations
- Weekly trend charts
- Potential savings calculations

## 🏗️ Architecture

### Backend
- **Framework**: Node.js with Express
- **OCR Engine**: Tesseract.js for expiry date extraction
- **Database**: In-memory storage (easily replaceable with MongoDB/PostgreSQL)
- **API**: RESTful endpoints for all features

### Web Frontend
- **Framework**: React with Vite
- **UI**: Modern, responsive design
- **Features**: Full CRUD operations, charts, WhatsApp integration

### Mobile App
- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Camera**: Expo Camera for product scanning
- **UI**: Modern, intuitive design with real-time updates

## 🚀 Quick Start

### Local Development

#### Backend
```bash
cd backend
npm install
npm start
```

#### Web Frontend
```bash
cd frontend
npm install
npm run dev
```
Open: `http://localhost:5173`

#### Mobile App
```bash
cd mobile
npm install
npx expo start
```
Scan QR code with Expo Go

## 🌐 Deployment

### Railway (Recommended)
1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. Deploy backend and frontend
4. Set environment variables
5. Done!

See `DEPLOY_RAILWAY.md` for detailed steps.

### Other Options
- **Vercel** (Frontend) + **Railway** (Backend)
- **Render** (Both)
- **Heroku** (Backend) + **Vercel** (Frontend)

See `DEPLOYMENT_GUIDE.md` for all options.

## 📱 Access

### Web
- Local: `http://localhost:5173`
- Production: Your deployed URL

### Mobile
- Local: Scan QR code with Expo Go
- Production: Update API URL in `mobile/App.js`

## 📊 API Endpoints

### Products
- `GET /api/products/:storeId` - Get all products
- `POST /api/products` - Create new product
- `GET /api/products/:storeId/alerts/near-expiry` - Get near-expiry products

### Credits
- `GET /api/credits/:storeId` - Get all credits
- `POST /api/credits` - Create new credit
- `GET /api/credits/:storeId/alerts/high-risk` - Get high-risk credits

### Reports
- `GET /api/reports/:storeId/daily` - Get daily profit leak report
- `GET /api/reports/:storeId/score` - Get profit leak score

### OCR
- `POST /api/ocr/extract-expiry` - Extract expiry date from image

## 🎨 Features

- ✅ **Working OCR**: Real expiry date detection
- ✅ **AI Risk Scoring**: Intelligent credit assessment
- ✅ **Profit Leak Score**: Unique health metric
- ✅ **WhatsApp Integration**: Send reminders directly
- ✅ **Beautiful UI**: Professional, modern design
- ✅ **Real-time Sync**: Web and mobile share data

## 📝 Documentation

- `DEPLOYMENT_GUIDE.md` - Complete deployment guide
- `DEPLOY_RAILWAY.md` - Railway deployment steps
- `RUN_ON_ALL_DEVICES.md` - Run on web and mobile
- `QUICK_START.md` - 5-minute setup

## 🛠️ Tech Stack

**Backend:**
- Node.js, Express.js
- Tesseract.js (OCR)
- Sharp (image processing)

**Web Frontend:**
- React, Vite
- React Router
- Recharts
- Axios

**Mobile:**
- React Native, Expo
- React Navigation
- Expo Camera
- Axios

## 📈 Business Model

- **Pricing**: ₹299-₹999/month per store
- **ROI**: 10x subscription cost in first month
- **Market**: 4-5 million kirana stores in India
- **Unit Economics**: LTV/CAC ratio of 6-9x

## 📄 License

Built for hackathon demonstration purposes.

## 👥 Repository

**GitHub:** https://github.com/chiragporwal58-afk/KiranaIQ

---

**Tagline**: *"We don't help you make more money. We help you stop losing it."*
