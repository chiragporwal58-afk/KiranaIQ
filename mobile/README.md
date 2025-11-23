# KiranaIQ Mobile App

React Native mobile application for KiranaIQ - The Profit Leak Detector

## Setup

```bash
npm install
npm start
```

## Running the App

### Development
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app

### Build
```bash
expo build:android
expo build:ios
```

## Configuration

Update `API_BASE_URL` in `App.js` to point to your backend:
```javascript
const API_BASE_URL = 'http://YOUR_IP:3000/api';
```

For Android emulator, use `10.0.2.2` instead of `localhost`.

## Features

### Screens
1. **Dashboard** - Profit Leak Score, quick stats, recommendations
2. **Products** - Product list with expiry alerts, camera scanning
3. **Credits** - Customer credit tracking with risk scores
4. **Reports** - Comprehensive daily reports with charts

### Navigation
- Bottom tab navigation for main screens
- Stack navigation for detail views
- Camera screen for product scanning

## Permissions

The app requires:
- Camera permission (for scanning expiry dates)
- Storage permission (for image selection)

## Troubleshooting

### Camera not working
- Ensure camera permissions are granted
- Check if device/emulator has camera support

### API connection issues
- Verify backend is running
- Check `API_BASE_URL` in `App.js`
- For Android emulator, use `10.0.2.2:3000` instead of `localhost:3000`

### OCR not detecting dates
- Ensure expiry date is clearly visible in image
- Good lighting helps
- Try different angles

## Dependencies

- expo-camera - Camera functionality
- expo-image-picker - Image selection
- @react-navigation - Navigation
- axios - API calls
- react-native-chart-kit - Charts and visualizations
- moment - Date formatting


