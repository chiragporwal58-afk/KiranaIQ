# 🌐📱 Run KiranaIQ on Web AND Mobile

Complete guide to run both web and mobile versions simultaneously.

## 🎯 Overview

You can run:
- **Web App** (React) - On laptop browser
- **Mobile App** (React Native) - On phone via Expo Go
- **Backend** (Node.js) - Serves both

All three share the same backend and data!

---

## 🚀 Quick Start (3 Terminals)

### Terminal 1: Backend
```bash
cd backend
npm start
```
✅ Backend runs on `http://localhost:3000`

### Terminal 2: Web Frontend
```bash
cd frontend
npm install  # (if not done)
npm run dev
```
✅ Web app runs on `http://localhost:5173`
**Open in browser:** `http://localhost:5173`

### Terminal 3: Mobile App
```bash
cd mobile
npm install  # (if not done)
npx expo start
```
✅ Shows QR code - Scan with Expo Go on phone

---

## 📋 Step-by-Step

### Step 1: Start Backend

**Open Terminal/PowerShell 1:**

```bash
cd backend
npm start
```

**Verify it's working:**
- Open browser: `http://localhost:3000/api/health`
- Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

**Keep this terminal open!**

---

### Step 2: Start Web Frontend

**Open Terminal/PowerShell 2 (NEW window):**

```bash
cd frontend
npm install
npm run dev
```

**You'll see:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Open in browser:** `http://localhost:5173`

**Keep this terminal open!**

---

### Step 3: Start Mobile App

**Open Terminal/PowerShell 3 (NEW window):**

```bash
cd mobile
npm install
npx expo start
```

**You'll see:**
- QR code in terminal
- URL like `exp://192.168.x.x:8081`

**On your phone:**
1. Open Expo Go app
2. Scan QR code
3. App loads on phone

**Keep this terminal open!**

---

## ✅ What You'll Have

### On Laptop (Browser):
- Full web interface at `http://localhost:5173`
- Dashboard, Products, Credits, Reports
- User profile in top right
- WhatsApp integration
- All features with full screen

### On Phone (Expo Go):
- Mobile app (scan QR code)
- Dashboard, Products, Credits, Reports
- Camera scanning for expiry dates
- Mobile-optimized interface

### Both Share:
- Same backend database
- Real-time data sync
- Same store data
- Work simultaneously

---

## 🔧 Configuration

### Web Frontend
- **URL:** `http://localhost:5173`
- **Backend:** `http://localhost:3000/api` (automatic via proxy)
- **No configuration needed!**

### Mobile App
- **Backend:** `http://172.20.10.6:3000/api` (your laptop's IP)
- **Configured in:** `mobile/App.js`
- **If IP changes:** Update `mobile/App.js`

---

## 🐛 Troubleshooting

### Web App Not Loading

**Problem:** Browser shows error or blank page

**Solutions:**
1. ✅ Backend running? (Check Terminal 1)
2. ✅ Frontend running? (Check Terminal 2)
3. ✅ Try: `http://localhost:5173`
4. ✅ Check browser console (F12) for errors

### Mobile App Not Connecting

**Problem:** "Network Error" on phone

**Solutions:**
1. ✅ Backend running? (Check Terminal 1)
2. ✅ Phone and laptop on same WiFi?
3. ✅ IP correct in `mobile/App.js`?
4. ✅ Test: Open `http://172.20.10.6:3000/api/health` in phone browser

### QR Code Not Showing

**Problem:** No QR code in terminal

**Solutions:**
1. ✅ Wait 10-15 seconds
2. ✅ Try: `npx expo start --tunnel`
3. ✅ Check for error messages
4. ✅ Try: `npx expo start -c` (clear cache)

---

## 💡 Pro Tips

1. **Keep all 3 terminals visible** - Easy to monitor
2. **Bookmark web app** - Quick access: `http://localhost:5173`
3. **Use web for reports** - Big screen for detailed analysis
4. **Use mobile for scanning** - Camera works best on phone
5. **Both sync in real-time** - Changes on one appear on the other

---

## 📊 Typical Workflow

**Morning:**
- Open web app on laptop → Check full dashboard

**During Day:**
- Use phone → Scan products, check credits on the go

**Evening:**
- Use laptop → View detailed reports, send WhatsApp reminders

---

## 🎯 Quick Reference

| Component | Port | URL | Device |
|-----------|------|-----|--------|
| Backend | 3000 | `http://localhost:3000` | Laptop |
| Web Frontend | 5173 | `http://localhost:5173` | Laptop Browser |
| Mobile App | - | QR Code | Phone (Expo Go) |
| Backend (Phone) | 3000 | `http://172.20.10.6:3000` | Phone connects to laptop |

---

## 🚀 You're Ready!

Start all 3 components and use KiranaIQ on both web and mobile!

**For detailed setup:** See `RUN_ON_ALL_DEVICES.md`

