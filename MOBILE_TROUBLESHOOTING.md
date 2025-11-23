# 🔧 Mobile App Troubleshooting Guide

## Common Issues & Solutions

### Issue 1: "Network Error" or "Cannot connect to backend"

**Symptoms:**
- App loads but shows "Network Error"
- Dashboard shows no data
- API calls fail

**Solutions:**

1. **Check Backend is Running:**
   ```bash
   # Open browser: http://localhost:3000/api/health
   # Should see: {"status":"ok","message":"KiranaIQ API is running"}
   ```

2. **Verify IP Address:**
   - Your current IP: `172.20.10.6`
   - Check if it changed:
     ```bash
     # Windows
     ipconfig
     # Look for "IPv4 Address"
     ```
   - Update `mobile/App.js` if IP changed:
     ```javascript
     const API_BASE_URL = 'http://YOUR_NEW_IP:3000/api';
     ```

3. **Same WiFi Network:**
   - Phone and laptop MUST be on same WiFi
   - Check both devices are connected to same network

4. **Test Backend from Phone:**
   - Open phone browser
   - Go to: `http://172.20.10.6:3000/api/health`
   - Should see JSON response
   - If not, firewall is blocking

5. **Windows Firewall:**
   - Go to Windows Defender Firewall
   - Allow Node.js through firewall
   - Or temporarily disable firewall for testing

---

### Issue 2: Expo App Won't Start

**Symptoms:**
- `npm start` shows errors
- QR code doesn't appear
- Expo dev server crashes

**Solutions:**

1. **Clear Expo Cache:**
   ```bash
   cd mobile
   expo start -c
   ```

2. **Reinstall Dependencies:**
   ```bash
   cd mobile
   rm -rf node_modules
   npm install
   ```

3. **Check Node Version:**
   ```bash
   node --version
   # Should be 16+ or 18+
   ```

4. **Update Expo CLI:**
   ```bash
   npm install -g expo-cli@latest
   ```

---

### Issue 3: QR Code Not Scanning

**Symptoms:**
- QR code appears but won't scan
- Camera doesn't recognize QR code

**Solutions:**

1. **Try Manual URL Entry:**
   - Open Expo Go app
   - Tap "Enter URL manually"
   - Enter: `exp://YOUR_IP:8081`
   - (Check terminal for exact URL)

2. **Check Network:**
   - Phone and laptop on same WiFi
   - Try disconnecting and reconnecting WiFi

3. **Use Tunnel Mode:**
   ```bash
   cd mobile
   expo start --tunnel
   ```
   - This works even on different networks
   - Slower but more reliable

---

### Issue 4: App Crashes on Launch

**Symptoms:**
- App opens then immediately closes
- Red error screen appears

**Solutions:**

1. **Check Console for Errors:**
   - Look at terminal where `npm start` is running
   - Check for red error messages

2. **Common Fixes:**
   ```bash
   cd mobile
   # Clear cache
   expo start -c
   
   # Or reinstall
   rm -rf node_modules
   npm install
   ```

3. **Check Screen Files:**
   - All screen files should exist in `mobile/screens/`
   - Check for syntax errors

---

### Issue 5: Camera Not Working

**Symptoms:**
- Camera screen shows error
- Permission denied

**Solutions:**

1. **Grant Permissions:**
   - Go to phone Settings
   - Find Expo Go app
   - Enable Camera permission

2. **Test Camera:**
   - Try using phone's regular camera app
   - If that works, it's an Expo permission issue

---

## Step-by-Step Fix

### Complete Reset (if nothing works):

1. **Stop all processes:**
   - Close all terminals
   - Kill Node processes if needed

2. **Restart Backend:**
   ```bash
   cd backend
   npm start
   ```

3. **Clear and Restart Mobile:**
   ```bash
   cd mobile
   expo start -c
   ```

4. **Reconnect Phone:**
   - Close Expo Go app completely
   - Reopen and scan QR code again

---

## Quick Diagnostic Commands

```bash
# Check backend
curl http://localhost:3000/api/health

# Check your IP
ipconfig  # Windows
ifconfig  # Mac/Linux

# Test from phone browser
# Open: http://YOUR_IP:3000/api/health
```

---

## Still Not Working?

1. **Check Terminal Output:**
   - Look for error messages
   - Copy exact error text

2. **Verify All Files Exist:**
   - `mobile/App.js` ✓
   - `mobile/screens/DashboardScreen.js` ✓
   - `mobile/screens/ProductsScreen.js` ✓
   - All other screen files ✓

3. **Check Dependencies:**
   ```bash
   cd mobile
   npm list --depth=0
   ```

4. **Try Tunnel Mode:**
   ```bash
   cd mobile
   expo start --tunnel
   ```

---

## Success Checklist

- [ ] Backend running on port 3000
- [ ] Mobile app started (QR code visible)
- [ ] Phone and laptop on same WiFi
- [ ] IP address correct in mobile/App.js
- [ ] Expo Go app installed on phone
- [ ] QR code scanned successfully
- [ ] App loads without errors
- [ ] Dashboard shows data (not "Network Error")

---

**Need more help?** Check the error message in terminal or Expo Go app and share it!


