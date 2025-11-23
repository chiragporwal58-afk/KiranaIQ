# KiranaIQ Setup Guide

Complete setup instructions for running KiranaIQ locally.

## Prerequisites

1. **Node.js** (v16 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify: `node --version`

2. **npm** (comes with Node.js)
   - Verify: `npm --version`

3. **Expo CLI** (for mobile app)
   ```bash
   npm install -g expo-cli
   ```

4. **Android Studio** (for Android) OR **Xcode** (for iOS)
   - Or use Expo Go app on your phone

## Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend will run on `http://localhost:3000`

**Verify it's working:**
- Open browser: `http://localhost:3000/api/health`
- Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

## Step 2: Mobile App Setup

### Option A: Using Expo Go (Recommended for Quick Testing)

1. Install Expo Go app on your phone:
   - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS](https://apps.apple.com/app/expo-go/id982107779)

2. Start the mobile app:
```bash
# Navigate to mobile directory
cd mobile

# Install dependencies
npm install

# Start Expo
npm start
```

3. Scan the QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app (then open in Expo Go)

### Option B: Using Emulator/Simulator

**Android:**
```bash
cd mobile
npm start
# Press 'a' to open Android emulator
```

**iOS (Mac only):**
```bash
cd mobile
npm start
# Press 'i' to open iOS simulator
```

## Step 3: Configure API URL

If running on a physical device, update the API URL in `mobile/App.js`:

```javascript
// For Android emulator, use:
const API_BASE_URL = 'http://10.0.2.2:3000/api';

// For iOS simulator, use:
const API_BASE_URL = 'http://localhost:3000/api';

// For physical device, use your computer's IP:
const API_BASE_URL = 'http://192.168.1.XXX:3000/api';
```

To find your IP:
- **Windows**: `ipconfig` (look for IPv4 Address)
- **Mac/Linux**: `ifconfig` (look for inet)

## Step 4: Test the App

1. **Backend is running** ✓
2. **Mobile app is running** ✓
3. **Open the app** and navigate through:
   - Dashboard (should show Profit Leak Score)
   - Products (should show sample products)
   - Credits (should show sample credits)
   - Reports (should show daily report)

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change PORT in backend/.env or kill the process using port 3000
```

**Dependencies not installing:**
```bash
# Clear npm cache
npm cache clean --force
# Try again
npm install
```

### Mobile App Issues

**Can't connect to backend:**
- Check if backend is running
- Verify API_BASE_URL in App.js
- For physical device, ensure phone and computer are on same WiFi
- Check firewall settings

**Camera not working:**
- Grant camera permissions when prompted
- On emulator, camera might not work (use image picker instead)

**OCR not detecting dates:**
- Ensure good lighting
- Expiry date should be clearly visible
- Try different angles
- For demo, you can manually add products

### Common Errors

**"Network Error" in mobile app:**
- Backend not running
- Wrong API URL
- CORS issues (should be handled, but check backend/server.js)

**"Module not found":**
- Run `npm install` in the directory
- Clear node_modules and reinstall

**Expo errors:**
- Clear Expo cache: `expo start -c`
- Reinstall dependencies

## Demo Data

The app comes with pre-loaded demo data:
- 3 products (milk, bread, cola) with different expiry statuses
- 3 customer credits with varying risk levels
- Realistic loss calculations

## Next Steps

1. **Test Camera**: Take a photo of a product with visible expiry date
2. **Add Products**: Use the scan feature or manually add products
3. **Check Credits**: View customer credit risk scores
4. **View Reports**: See comprehensive daily analysis

## For Hackathon Demo

1. **Show Dashboard**: Display Profit Leak Score and quick stats
2. **Scan Product**: Demonstrate OCR expiry detection
3. **View Alerts**: Show near-expiry products
4. **Check Credits**: Display high-risk customers
5. **View Report**: Comprehensive analysis with recommendations

## Production Deployment

For production:
1. Replace in-memory storage with MongoDB/PostgreSQL
2. Use Google Cloud Vision API for better OCR accuracy
3. Add authentication and multi-store support
4. Deploy backend to Heroku/AWS/Azure
5. Build mobile app with `expo build`

---

**Need Help?** Check the main README.md for more details.


