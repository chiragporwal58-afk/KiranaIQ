# Running KiranaIQ on Mobile & Laptop 📱💻

Complete guide to run KiranaIQ on both your phone and laptop simultaneously.

## 📋 Overview

You have 3 components:
1. **Backend** (Node.js) - Runs on laptop, serves API
2. **Web Frontend** (React) - Runs on laptop, accessible via browser
3. **Mobile App** (React Native) - Runs on phone via Expo Go

---

## 🚀 Step-by-Step Setup

### Step 1: Start Backend (Laptop)

**Open Terminal 1:**

```bash
cd backend
npm install  # (if not done already)
npm start
```

✅ Backend runs on `http://localhost:3000`

**Verify it's working:**
- Open browser: `http://localhost:3000/api/health`
- Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

---

### Step 2: Start Web Frontend (Laptop)

**Open Terminal 2 (New Terminal):**

```bash
cd frontend
npm install  # (if not done already)
npm run dev
```

✅ Web app runs on `http://localhost:5173`

**Access on laptop:**
- Open browser: `http://localhost:5173`
- You'll see the full web interface

---

### Step 3: Start Mobile App (For Phone)

**Open Terminal 3 (New Terminal):**

```bash
cd mobile
npm install  # (if not done already)
npm start
```

✅ Expo dev server starts
- You'll see a QR code in the terminal

**On Your Phone:**
1. Install **Expo Go** app:
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Connect to same WiFi** as your laptop

3. **Scan QR code:**
   - **Android**: Open Expo Go → Tap "Scan QR code"
   - **iOS**: Open Camera app → Scan QR → Tap notification

---

## 🔧 Important: Update API URL for Mobile

The mobile app needs to connect to your laptop's IP address (not localhost).

### Find Your Laptop's IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., `172.20.10.6`)

**Mac/Linux:**
```bash
ifconfig
```
Look for "inet" under your WiFi adapter

### Update Mobile App Configuration

Edit `mobile/App.js`:

```javascript
// Replace this line:
const API_BASE_URL = 'http://localhost:3000/api';

// With your laptop's IP:
const API_BASE_URL = 'http://172.20.10.6:3000/api';  // Use YOUR IP
```

**Save the file** - Expo will auto-reload!

---

## 📱 Access Summary

### On Laptop:
- **Web App**: `http://localhost:5173`
- **Backend API**: `http://localhost:3000/api`

### On Phone:
- **Mobile App**: Scan QR code with Expo Go
- **Backend API**: `http://YOUR_LAPTOP_IP:3000/api` (e.g., `http://172.20.10.6:3000/api`)

---

## 🔥 Quick Start Commands

### All-in-One (3 Terminals)

**Terminal 1 - Backend:**
```bash
cd backend && npm start
```

**Terminal 2 - Web Frontend:**
```bash
cd frontend && npm run dev
```

**Terminal 3 - Mobile App:**
```bash
cd mobile && npm start
```

---

## ✅ Verification Checklist

### Backend:
- [ ] Terminal shows: `🚀 KiranaIQ Backend running on port 3000`
- [ ] Browser: `http://localhost:3000/api/health` works

### Web Frontend:
- [ ] Terminal shows: `Local: http://localhost:5173`
- [ ] Browser opens and shows Dashboard

### Mobile App:
- [ ] Terminal shows QR code
- [ ] Phone scans QR code successfully
- [ ] App loads on phone
- [ ] Dashboard shows data (not "Network Error")

---

## 🐛 Troubleshooting

### Mobile App Shows "Network Error"

**Problem:** Phone can't connect to backend

**Solutions:**
1. ✅ Check laptop IP address is correct in `mobile/App.js`
2. ✅ Phone and laptop on same WiFi network
3. ✅ Backend is running
4. ✅ Windows Firewall might be blocking:
   - Go to Windows Defender Firewall
   - Allow Node.js through firewall
   - Or temporarily disable firewall for testing

### Web Frontend Can't Connect

**Problem:** Web app shows errors

**Solutions:**
1. ✅ Backend is running on port 3000
2. ✅ Check browser console for errors
3. ✅ Try: `http://localhost:5173`

### QR Code Not Working

**Problem:** Can't scan QR code

**Solutions:**
1. ✅ Phone and laptop on same WiFi
2. ✅ Try typing the URL manually in Expo Go
3. ✅ Check if firewall is blocking Expo

### Backend Port Already in Use

**Problem:** Port 3000 is busy

**Solutions:**
1. Kill the process using port 3000:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```
2. Or change port in `backend/.env`:
   ```
   PORT=3001
   ```
   Then update frontend API URLs

---

## 📊 What You Can Do

### On Laptop (Web):
- ✅ Full dashboard with charts
- ✅ Manage products (add, delete)
- ✅ Manage credits (add, delete, send WhatsApp)
- ✅ View comprehensive reports
- ✅ All features with full screen

### On Phone (Mobile App):
- ✅ Dashboard with Profit Leak Score
- ✅ Scan product expiry dates (camera)
- ✅ View products and credits
- ✅ View reports
- ✅ Mobile-optimized interface

### Both Share:
- ✅ Same backend database
- ✅ Real-time sync
- ✅ Same data across devices

---

## 🎯 Typical Workflow

1. **Morning**: Check dashboard on laptop (big screen, full report)
2. **During Day**: Use phone to scan products, check credits
3. **Evening**: Review full report on laptop, send WhatsApp reminders

---

## 💡 Pro Tips

1. **Keep all 3 terminals open** - Easy to see if something crashes
2. **Use same WiFi** - Phone and laptop must be on same network
3. **Bookmark web app** - `http://localhost:5173` for quick access
4. **Test WhatsApp** - Add a credit with your own phone number to test
5. **Check IP regularly** - IP might change if you reconnect WiFi

---

## 🚀 Quick Reference

| Component | Port | URL | Device |
|-----------|------|-----|--------|
| Backend | 3000 | `http://localhost:3000` | Laptop |
| Web Frontend | 5173 | `http://localhost:5173` | Laptop Browser |
| Mobile App | - | QR Code | Phone (Expo Go) |
| Backend (Phone) | 3000 | `http://YOUR_IP:3000` | Phone connects to laptop |

---

## 📞 Need Help?

1. Check all 3 terminals for error messages
2. Verify backend health: `http://localhost:3000/api/health`
3. Check phone can access: `http://YOUR_IP:3000/api/health` in phone browser
4. Ensure all dependencies installed: `npm install` in each folder

---

**You're all set!** 🎉

Now you can use KiranaIQ on both your laptop and phone simultaneously!


