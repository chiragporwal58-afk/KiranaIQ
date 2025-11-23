# 📱 How to Start Mobile App and See QR Code

## If QR Code Not Showing - Try These:

### Method 1: Clear Cache and Start (Recommended)

```bash
cd mobile
npx expo start -c
```

The `-c` flag clears cache and forces fresh start.

---

### Method 2: Install Expo CLI Globally

```bash
npm install -g expo-cli
cd mobile
expo start
```

---

### Method 3: Use npx (No Installation Needed)

```bash
cd mobile
npx expo start
```

---

### Method 4: Check for Errors

If nothing appears, check:
1. Are there error messages in terminal?
2. Is Node.js installed? (`node --version`)
3. Are dependencies installed? (`cd mobile && npm install`)

---

## What You Should See:

When Expo starts successfully, you'll see:

```
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│   [QR CODE APPEARS HERE]                                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘

› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web

› Press r │ reload app
› Press m │ toggle menu
```

---

## If Still No QR Code:

1. **Check Terminal Output:**
   - Look for any red error messages
   - Check if it says "Metro bundler" or "Expo"

2. **Try Tunnel Mode:**
   ```bash
   cd mobile
   npx expo start --tunnel
   ```
   This always shows QR code and works on any network.

3. **Check Dependencies:**
   ```bash
   cd mobile
   npm install
   ```

4. **Verify Expo is Installed:**
   ```bash
   npx expo --version
   ```

---

## Alternative: Manual URL Entry

If QR code still doesn't appear:

1. Look for URL in terminal (starts with `exp://`)
2. Open Expo Go app on phone
3. Tap "Enter URL manually"
4. Paste the URL

---

## Quick Fix Commands:

```bash
# 1. Go to mobile directory
cd mobile

# 2. Install dependencies (if needed)
npm install

# 3. Start with clear cache
npx expo start -c

# OR use tunnel mode (always works)
npx expo start --tunnel
```

---

**Still not working?** Share the exact error message from terminal!


