# 🔧 Quick Fix for Mobile App

## If Mobile App Not Working - Try These Steps:

### Step 1: Make Sure Backend is Running

```bash
# Terminal 1
cd backend
npm start
```

✅ Check: Open `http://localhost:3000/api/health` in browser

---

### Step 2: Install/Reinstall Mobile Dependencies

```bash
# Terminal 2
cd mobile
npm install
```

---

### Step 3: Clear Expo Cache and Start

```bash
cd mobile
expo start -c
```

The `-c` flag clears cache which fixes many issues.

---

### Step 4: Check Your IP Address

```bash
# Windows
ipconfig
```

Look for "IPv4 Address" (e.g., 172.20.10.6)

**Update mobile/App.js if IP changed:**
```javascript
const API_BASE_URL = 'http://YOUR_IP:3000/api';
```

---

### Step 5: Test Backend from Phone

1. Make sure phone and laptop on **SAME WiFi**
2. Open phone browser
3. Go to: `http://172.20.10.6:3000/api/health`
4. Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

If this doesn't work → **Firewall is blocking!**

**Fix Firewall:**
- Windows Defender Firewall → Allow an app
- Allow Node.js through firewall

---

### Step 6: Use Tunnel Mode (If WiFi Issues)

```bash
cd mobile
expo start --tunnel
```

This works even if phone and laptop are on different networks (slower but reliable).

---

## Common Errors & Fixes

### "Network Error"
- ✅ Backend running?
- ✅ Same WiFi?
- ✅ IP correct?
- ✅ Firewall allowing?

### "Cannot connect to expo"
- ✅ Try: `expo start -c` (clear cache)
- ✅ Try tunnel mode: `expo start --tunnel`

### "Module not found"
- ✅ Run: `cd mobile && npm install`

### QR Code won't scan
- ✅ Try manual URL entry in Expo Go
- ✅ Check terminal for exact URL

---

## Still Not Working?

Share the exact error message you see and I'll help fix it!


