# 🚀 Quick Start - Run Everything

## Your Current Setup

- **Laptop IP**: `172.20.10.6` ✅ (Already configured in mobile app)
- **Backend Port**: `3000`
- **Web Frontend Port**: `5173`

---

## ⚡ Quick Start (3 Simple Steps)

### Step 1: Start Backend

**Open PowerShell/Terminal and run:**
```bash
cd backend
npm start
```

**✅ You should see:** `🚀 KiranaIQ Backend running on port 3000`

**Keep this terminal open!**

---

### Step 2: Start Web Frontend

**Open a NEW PowerShell/Terminal window and run:**
```bash
cd frontend
npm run dev
```

**✅ You should see:** `Local: http://localhost:5173`

**Open in browser:** `http://localhost:5173`

**Keep this terminal open!**

---

### Step 3: Start Mobile App

**Open a THIRD PowerShell/Terminal window and run:**
```bash
cd mobile
npm start
```

**✅ You should see:** A QR code in the terminal

**On your phone:**
1. Make sure phone and laptop are on **same WiFi**
2. Open **Expo Go** app
3. **Scan the QR code**
4. App loads on your phone! 📱

---

## 📱 Access Points

### On Laptop:
- 🌐 **Web App**: Open browser → `http://localhost:5173`
- 🔧 **Backend API**: `http://localhost:3000/api/health`

### On Phone:
- 📱 **Mobile App**: Scan QR code with Expo Go
- 🔧 **Backend API**: `http://172.20.10.6:3000/api` (already configured)

---

## ✅ Verification

### Check Backend:
Open browser: `http://localhost:3000/api/health`
- Should show: `{"status":"ok","message":"KiranaIQ API is running"}`

### Check Web Frontend:
Open browser: `http://localhost:5173`
- Should show: Dashboard with Profit Leak Score

### Check Mobile App:
- App should load on phone
- Dashboard should show data (not "Network Error")

---

## 🎯 What You Can Do Now

### On Laptop (Web):
- ✅ Full dashboard with charts
- ✅ Add/delete products
- ✅ Add/delete credits
- ✅ **Send WhatsApp reminders** (click button on credit)
- ✅ View detailed reports

### On Phone (Mobile):
- ✅ Dashboard with Profit Leak Score
- ✅ **Scan product expiry dates** (camera feature)
- ✅ View products and credits
- ✅ View reports

### Both Devices:
- ✅ Share same data (real-time sync)
- ✅ Same backend database
- ✅ Work simultaneously

---

## 🐛 Quick Troubleshooting

### Mobile shows "Network Error"
1. ✅ Phone and laptop on same WiFi?
2. ✅ Backend running? (Check Terminal 1)
3. ✅ Windows Firewall blocking? (Allow Node.js)

### Web app not loading
1. ✅ Backend running? (Check Terminal 1)
2. ✅ Frontend running? (Check Terminal 2)
3. ✅ Try: `http://localhost:5173`

### QR code not working
1. ✅ Phone and laptop on same WiFi
2. ✅ Try typing URL manually in Expo Go
3. ✅ Check firewall settings

---

## 💡 Pro Tips

1. **Keep all 3 terminals visible** - Easy to monitor
2. **Bookmark web app** - Quick access: `http://localhost:5173`
3. **Test WhatsApp** - Add credit with your phone number
4. **Use phone for scanning** - Camera works best on mobile
5. **Use laptop for reports** - Big screen for detailed analysis

---

## 📊 Typical Usage

**Morning:**
- Open web app on laptop → Check full dashboard

**During Day:**
- Use phone → Scan products, check credits

**Evening:**
- Use laptop → View full reports, send WhatsApp reminders

---

## 🎉 You're Ready!

All 3 components are running:
1. ✅ Backend (Terminal 1)
2. ✅ Web Frontend (Terminal 2) 
3. ✅ Mobile App (Terminal 3)

**Start using KiranaIQ on both devices now!** 🚀


