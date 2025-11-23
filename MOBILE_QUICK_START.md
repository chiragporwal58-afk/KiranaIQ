# 📱 Run Mobile App on Your Phone - Simple Steps

## ⚡ Quick Start (2 Steps)

### Step 1: Start Backend
```bash
cd backend
npm start
```
✅ Keep this terminal open!

### Step 2: Start Mobile App
```bash
cd mobile
npx expo start
```
✅ QR code will appear in terminal

### Step 3: Scan QR Code
- **Android:** Open Expo Go → Tap "Scan QR code"
- **iOS:** Open Camera → Scan QR → Tap notification

---

## 📋 Detailed Steps

### 1. Install Expo Go on Phone

**Android:**
- Open Play Store
- Search "Expo Go"
- Install the app

**iOS:**
- Open App Store  
- Search "Expo Go"
- Install the app

---

### 2. Make Sure Backend is Running

**Open Terminal 1:**
```bash
cd backend
npm start
```

**Verify:**
- Open browser: `http://localhost:3000/api/health`
- Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

---

### 3. Start Mobile App

**Open Terminal 2 (NEW terminal):**
```bash
cd mobile
npx expo start
```

**You'll see:**
```
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go

┌─────────────────────────────────┐
│                                 │
│   [QR CODE APPEARS HERE]        │
│                                 │
└─────────────────────────────────┘
```

---

### 4. Connect Your Phone

**IMPORTANT:** Phone and laptop must be on **SAME WiFi network**

**Android:**
1. Open **Expo Go** app
2. Tap **"Scan QR code"** button
3. Point camera at QR code in terminal
4. App loads automatically

**iOS:**
1. Open **Camera** app (not Expo Go)
2. Point at QR code in terminal
3. Tap the notification that appears
4. Opens in Expo Go app

---

## 🔧 If QR Code Doesn't Appear

### Option 1: Use Tunnel Mode (Always Works)
```bash
cd mobile
npx expo start --tunnel
```
This always shows QR code and works on any network.

### Option 2: Clear Cache
```bash
cd mobile
npx expo start -c
```

### Option 3: Manual URL Entry
1. Look for URL in terminal (starts with `exp://`)
2. Open Expo Go app
3. Tap "Enter URL manually"
4. Paste the URL

---

## 🐛 Troubleshooting

### "Network Error" on Phone

**Check:**
1. ✅ Backend running? (Terminal 1)
2. ✅ Phone and laptop on same WiFi?
3. ✅ IP correct? (Currently: `172.20.10.6`)
4. ✅ Test: Open `http://172.20.10.6:3000/api/health` in phone browser

**If phone browser can't access backend:**
- Windows Firewall is blocking
- Go to: Windows Defender Firewall → Allow an app
- Allow Node.js through firewall

### QR Code Won't Scan

**Try:**
1. Use tunnel mode: `npx expo start --tunnel`
2. Enter URL manually in Expo Go
3. Make sure phone and laptop on same WiFi

### App Crashes

**Fix:**
```bash
cd mobile
npx expo start -c  # Clear cache
```

---

## ✅ Success Checklist

- [ ] Expo Go installed on phone
- [ ] Backend running (Terminal 1)
- [ ] Mobile app started (Terminal 2 - QR code visible)
- [ ] Phone and laptop on same WiFi
- [ ] QR code scanned successfully
- [ ] App loads on phone
- [ ] Dashboard shows data (not "Network Error")

---

## 🎯 What You'll See on Phone

Once connected:
- ✅ Dashboard with Profit Leak Score
- ✅ Products screen
- ✅ Credits screen  
- ✅ Reports screen
- ✅ Camera for scanning expiry dates

---

## 💡 Pro Tips

1. **Keep both terminals open** - Easy to monitor
2. **Same WiFi is critical** - Must be on same network
3. **Use tunnel mode if WiFi issues** - Works on any network
4. **Test backend from phone** - Open `http://172.20.10.6:3000/api/health` in phone browser

---

## 🚀 Quick Commands

```bash
# Start backend
cd backend && npm start

# Start mobile (normal)
cd mobile && npx expo start

# Start mobile (tunnel - more reliable)
cd mobile && npx expo start --tunnel

# Start mobile (clear cache)
cd mobile && npx expo start -c
```

---

**That's it!** Follow these steps and your mobile app will run on your phone! 📱
