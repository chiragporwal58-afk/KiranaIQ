# 🔗 Single Link Access to KiranaIQ

## Option 1: Web Version (Easiest - Works on Any Device)

### Access Web App Directly:
```
http://localhost:5173
```

**Works on:**
- ✅ Laptop browser
- ✅ Phone browser (mobile-optimized)
- ✅ Tablet browser
- ✅ Any device with browser

**No app installation needed!**

---

## Option 2: Mobile App via Direct Link

### Step 1: Get Expo URL

When you run `npx expo start`, you'll see a URL like:
```
exp://192.168.1.100:8081
```

### Step 2: Create Direct Link

**Option A: Use the HTML page**
1. Open `mobile/open-app.html` in browser
2. Add URL parameter: `?url=exp://YOUR_URL`
3. Click "Open in Expo Go"

**Option B: Direct Link**
```
exp://192.168.1.100:8081
```
- Copy this URL
- Share it or bookmark it
- Open in Expo Go app

---

## Option 3: Web Version on Mobile (Recommended)

### Access via Browser on Phone:

1. **Make sure web app is running:**
   ```bash
   cd frontend
   npm run dev
   ```

2. **Find your laptop's IP:**
   ```bash
   ipconfig
   # Look for IPv4 Address (e.g., 172.20.10.6)
   ```

3. **On your phone browser, go to:**
   ```
   http://172.20.10.6:5173
   ```

**This works like a native app!**
- ✅ No Expo Go needed
- ✅ Works on any phone
- ✅ Full features
- ✅ Responsive design

---

## Quick Setup for Single Link Access

### For Web Version (Best Option):

1. **Start backend:**
   ```bash
   cd backend
   npm start
   ```

2. **Start web frontend:**
   ```bash
   cd frontend
   npm run dev -- --host
   ```

3. **Access from phone:**
   - Open browser on phone
   - Go to: `http://YOUR_IP:5173`
   - Bookmark it for quick access!

---

## Create a Shortcut Link

### On Phone Browser:

1. Open `http://YOUR_IP:5173` in phone browser
2. Tap browser menu (3 dots)
3. Select "Add to Home Screen"
4. Now you have a one-tap icon!

---

## Recommended: Use Web Version

**Why Web Version is Better:**
- ✅ No app installation
- ✅ Works on any device
- ✅ Single link: `http://YOUR_IP:5173`
- ✅ Same features as mobile app
- ✅ Responsive design
- ✅ Easy to share

**Just bookmark:** `http://172.20.10.6:5173` (your IP)

---

## Quick Access Links

**Web (Recommended):**
- Laptop: `http://localhost:5173`
- Phone: `http://172.20.10.6:5173`

**Mobile App (Expo):**
- Requires Expo Go app
- URL: `exp://YOUR_IP:8081` (from terminal)

---

**Best Solution: Use the web version - it's a single link that works everywhere!** 🌐

