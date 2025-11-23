# 📱 Run KiranaIQ on Your Phone - Simple Guide

## Quick Steps

### Step 1: Install Expo Go on Your Phone

**Android:**
- Open Play Store
- Search "Expo Go"
- Install the app

**iOS:**
- Open App Store
- Search "Expo Go"
- Install the app

---

### Step 2: Make Sure Backend is Running

**On your laptop, open Terminal/PowerShell:**

```bash
cd backend
npm start
```

✅ You should see: `🚀 KiranaIQ Backend running on port 3000`

**Keep this terminal open!**

---

### Step 3: Start Mobile App

**Open a NEW Terminal/PowerShell window:**

```bash
cd mobile
npm start
```

✅ You'll see a QR code in the terminal

---

### Step 4: Connect Your Phone

**Important:** Phone and laptop must be on the **SAME WiFi network**

**Android:**
1. Open **Expo Go** app
2. Tap **"Scan QR code"**
3. Point camera at QR code in terminal
4. App will load automatically

**iOS:**
1. Open **Camera** app (not Expo Go)
2. Point at QR code in terminal
3. Tap the notification that appears
4. Opens in Expo Go app

---

### Step 5: Test It!

Once the app loads on your phone:
- ✅ Dashboard should show Profit Leak Score
- ✅ Products screen should show sample products
- ✅ Credits screen should show customer credits
- ✅ Reports screen should show daily report

---

## 🔧 Troubleshooting

### "Network Error" on Phone

**Problem:** Phone can't connect to backend

**Solutions:**
1. ✅ Check backend is running (Step 2)
2. ✅ Phone and laptop on same WiFi?
3. ✅ Check IP address in `mobile/App.js`:
   - Should be: `http://172.20.10.6:3000/api`
   - If your IP changed, update it!

**To find your laptop's IP:**
```bash
# Windows
ipconfig

# Look for "IPv4 Address" (e.g., 172.20.10.6)
```

**Update mobile/App.js:**
```javascript
const API_BASE_URL = 'http://YOUR_IP:3000/api';
```

### QR Code Not Working

**Solutions:**
1. ✅ Phone and laptop on same WiFi
2. ✅ Try typing URL manually in Expo Go
3. ✅ Check firewall isn't blocking

### Backend Not Running

**Check:**
- Open browser: `http://localhost:3000/api/health`
- Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

---

## 📱 What You Can Do on Phone

- ✅ View Dashboard with Profit Leak Score
- ✅ **Scan product expiry dates** (camera feature)
- ✅ View all products
- ✅ View customer credits
- ✅ View reports
- ✅ All features work on mobile!

---

## 💡 Pro Tips

1. **Keep both terminals open** - Easy to see if something crashes
2. **Same WiFi is critical** - Phone and laptop must be connected
3. **Test backend first** - Make sure it's running before starting mobile app
4. **IP address matters** - If you reconnect WiFi, IP might change

---

## 🎯 Quick Checklist

- [ ] Expo Go installed on phone
- [ ] Backend running on laptop
- [ ] Mobile app started (QR code showing)
- [ ] Phone and laptop on same WiFi
- [ ] IP address correct in mobile/App.js
- [ ] QR code scanned successfully
- [ ] App loads on phone

---

## 🚀 You're Ready!

Follow these steps and you'll have KiranaIQ running on your phone in minutes!

**Need help?** Check the main `RUN_ON_ALL_DEVICES.md` for more details.


