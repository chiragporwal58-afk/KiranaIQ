# Running KiranaIQ on Your Phone 📱

## Quick Setup

### Step 1: Install Expo Go on Your Phone

- **Android**: [Download from Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **iOS**: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)

### Step 2: Make Sure Backend is Running

The backend should be running on your computer at `http://172.20.10.10.6:3000`

### Step 3: Start the Mobile App

```bash
cd mobile
npm install
npm start
```

### Step 4: Connect Your Phone

1. **Make sure your phone and computer are on the same WiFi network**
2. When Expo starts, you'll see a QR code
3. **Android**: Open Expo Go app → Tap "Scan QR code"
4. **iOS**: Open Camera app → Scan QR code → Tap the notification

### Step 5: Test the Connection

Once the app loads:
- You should see the Dashboard with Profit Leak Score
- If you see "Network Error", check:
  - Backend is running
  - Phone and computer on same WiFi
  - Firewall isn't blocking port 3000

## Troubleshooting

### "Network Error" or "Cannot connect"

1. **Check WiFi**: Phone and computer must be on the same network
2. **Check Backend**: Open `http://172.20.10.6:3000/api/health` in browser
3. **Check Firewall**: Windows Firewall might be blocking port 3000
   - Go to Windows Defender Firewall → Allow an app
   - Allow Node.js through firewall

### "Cannot GET /"

- Make sure backend is running
- Check the terminal for any errors
- Try accessing `http://172.20.10.6:3000/api/health` in your phone's browser

### Camera Not Working

- Grant camera permissions when prompted
- On some phones, you may need to enable permissions in Settings

## Alternative: Using USB (Android)

If WiFi doesn't work:

1. Connect phone via USB
2. Enable USB debugging on phone
3. Run: `adb reverse tcp:3000 tcp:3000`
4. Use `localhost:3000` in App.js

## Current Configuration

- **Your Computer IP**: `172.20.10.6`
- **Backend Port**: `3000`
- **API URL**: `http://172.20.10.6:3000/api`

If your IP changes, update `mobile/App.js` with the new IP address.

---

**Need help?** Check the main README.md or SETUP.md


