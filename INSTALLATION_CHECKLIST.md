# Installation Checklist ✅

Use this checklist to verify your KiranaIQ setup is complete.

## Prerequisites

- [ ] Node.js installed (v16+)
  - Check: `node --version`
- [ ] npm installed
  - Check: `npm --version`
- [ ] Expo CLI installed (for mobile)
  - Check: `expo --version`
  - Install: `npm install -g expo-cli`

## Backend Setup

- [ ] Navigate to `backend/` directory
- [ ] Run `npm install`
- [ ] Verify `node_modules/` folder exists
- [ ] Check `package.json` has all dependencies:
  - [ ] express
  - [ ] cors
  - [ ] multer
  - [ ] tesseract.js
  - [ ] sharp
  - [ ] moment
- [ ] Create `uploads/` directory (or it will be created automatically)
- [ ] Start server: `npm start`
- [ ] Verify backend running: Open `http://localhost:3000/api/health`
- [ ] Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

## Mobile App Setup

- [ ] Navigate to `mobile/` directory
- [ ] Run `npm install`
- [ ] Verify `node_modules/` folder exists
- [ ] Check `package.json` has all dependencies:
  - [ ] expo
  - [ ] react-native
  - [ ] @react-navigation packages
  - [ ] expo-camera
  - [ ] expo-image-picker
  - [ ] axios
  - [ ] react-native-chart-kit
- [ ] Update `API_BASE_URL` in `App.js` if needed
- [ ] Start app: `npm start`
- [ ] Verify Expo dev server starts

## Testing

### Backend Tests
- [ ] Health check works: `GET /api/health`
- [ ] Products endpoint: `GET /api/products/store1`
- [ ] Credits endpoint: `GET /api/credits/store1`
- [ ] Reports endpoint: `GET /api/reports/store1/daily`

### Mobile App Tests
- [ ] App launches without errors
- [ ] Dashboard shows Profit Leak Score
- [ ] Products screen shows sample products
- [ ] Credits screen shows sample credits
- [ ] Reports screen shows daily report
- [ ] Camera screen opens (permissions granted)
- [ ] Navigation works between screens

## Common Issues

### Backend Issues
- [ ] Port 3000 not in use
- [ ] All dependencies installed
- [ ] `uploads/` directory exists or is writable

### Mobile Issues
- [ ] Backend is running
- [ ] `API_BASE_URL` is correct
- [ ] For physical device: Phone and computer on same WiFi
- [ ] For emulator: Using correct IP (10.0.2.2 for Android)

## Demo Readiness

- [ ] Backend running and accessible
- [ ] Mobile app running and connected to backend
- [ ] Camera permissions granted
- [ ] Sample data visible in app
- [ ] All screens navigable
- [ ] No console errors

## Files Checklist

### Backend Files
- [ ] `server.js` - Main server
- [ ] `package.json` - Dependencies
- [ ] `models/product.js` - Product model
- [ ] `models/credit.js` - Credit model
- [ ] `routes/products.js` - Product routes
- [ ] `routes/credits.js` - Credit routes
- [ ] `routes/reports.js` - Report routes
- [ ] `routes/ocr.js` - OCR endpoint

### Mobile Files
- [ ] `App.js` - Main app with navigation
- [ ] `package.json` - Dependencies
- [ ] `screens/DashboardScreen.js`
- [ ] `screens/ProductsScreen.js`
- [ ] `screens/CameraScreen.js`
- [ ] `screens/CreditsScreen.js`
- [ ] `screens/ReportsScreen.js`
- [ ] `app.json` - Expo config

### Documentation
- [ ] `README.md` - Main documentation
- [ ] `SETUP.md` - Setup guide
- [ ] `QUICK_START.md` - Quick start
- [ ] `DEMO_SCRIPT.md` - Demo script
- [ ] `PROJECT_SUMMARY.md` - Project overview

## Final Verification

Run these commands to verify:

```bash
# Backend
cd backend
npm list --depth=0  # Should show all dependencies

# Mobile
cd mobile
npm list --depth=0  # Should show all dependencies
```

## Ready for Demo! 🎉

If all items are checked, you're ready to present KiranaIQ!

---

**Need help?** Check `SETUP.md` for detailed troubleshooting.


