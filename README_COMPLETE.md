# KiranaIQ - Complete Setup Guide 🛒

## 🎯 What You Have

A complete **Profit Leak Detector** system with:
- ✅ **Backend API** (Node.js/Express)
- ✅ **Web Frontend** (React) - For laptop/desktop
- ✅ **Mobile App** (React Native) - For phone
- ✅ **WhatsApp Integration** - Send credit reminders

---

## 🚀 Quick Start (3 Terminals)

### Terminal 1: Backend
```bash
cd backend
npm install
npm start
```
✅ Runs on: `http://localhost:3000`

### Terminal 2: Web Frontend  
```bash
cd frontend
npm install
npm run dev
```
✅ Runs on: `http://localhost:5173` (Open in browser)

### Terminal 3: Mobile App
```bash
cd mobile
npm install
npm start
```
✅ Shows QR code (Scan with Expo Go on phone)

---

## 📱 Running on Mobile & Laptop

### Your Current Configuration:
- **Laptop IP**: `172.20.10.6` ✅ (Already set in mobile app)
- **Backend**: `localhost:3000` (laptop) / `172.20.10.6:3000` (phone)
- **Web App**: `localhost:5173` (laptop only)

### Steps:
1. **Start Backend** (Terminal 1)
2. **Start Web Frontend** (Terminal 2) → Open `http://localhost:5173`
3. **Start Mobile App** (Terminal 3) → Scan QR with Expo Go
4. **Make sure phone and laptop on same WiFi**

**See `RUN_ON_ALL_DEVICES.md` for detailed guide!**

---

## 📂 Project Structure

```
qua/
├── backend/          # Node.js API server
│   ├── models/      # Data models
│   ├── routes/      # API routes
│   └── server.js    # Main server
│
├── frontend/         # React web app
│   ├── src/
│   │   ├── pages/   # Dashboard, Products, Credits, Reports
│   │   └── App.jsx  # Main app
│   └── package.json
│
├── mobile/           # React Native app
│   ├── screens/     # All app screens
│   └── App.js       # Main app (IP: 172.20.10.6)
│
└── README files
```

---

## ✨ Features

### Web Frontend (Laptop):
- 📊 Dashboard with Profit Leak Score
- 📦 Product management (add, delete)
- 💰 Credit management (add, delete)
- 💬 **WhatsApp integration** (send reminders)
- 📈 Detailed reports with charts

### Mobile App (Phone):
- 📊 Dashboard with Profit Leak Score
- 📷 **Camera scanning** (expiry date detection)
- 📦 View products
- 💰 View credits
- 📈 View reports

### Both:
- ✅ Real-time data sync
- ✅ Same backend database
- ✅ Work simultaneously

---

## 🔧 Configuration

### Mobile App IP Address

Already configured in `mobile/App.js`:
```javascript
const API_BASE_URL = 'http://172.20.10.6:3000/api';
```

**If your IP changes**, update this line!

### Find Your IP:
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

---

## 📚 Documentation

- **`RUN_ON_ALL_DEVICES.md`** - Complete guide for mobile + laptop
- **`START_ALL.md`** - Quick start guide
- **`QUICK_START.md`** - 5-minute setup
- **`SETUP.md`** - Detailed setup instructions
- **`DEMO_SCRIPT.md`** - Hackathon presentation guide

---

## 🎯 Usage Examples

### On Laptop:
1. Open `http://localhost:5173`
2. Add products with expiry dates
3. Add customer credits with phone numbers
4. Click "Send WhatsApp" to send reminders
5. View comprehensive reports

### On Phone:
1. Scan QR code with Expo Go
2. Use camera to scan product expiry dates
3. View dashboard and reports
4. Check credits on the go

---

## 🐛 Troubleshooting

### Mobile "Network Error"
- ✅ Phone and laptop on same WiFi?
- ✅ Backend running?
- ✅ IP address correct in `mobile/App.js`?
- ✅ Windows Firewall allowing Node.js?

### Web App Not Loading
- ✅ Backend running?
- ✅ Frontend running?
- ✅ Try: `http://localhost:5173`

### WhatsApp Not Working
- ✅ Credit has phone number?
- ✅ Phone number format: `+91 9876543210` or `9876543210`
- ✅ WhatsApp installed on device?

---

## 🎉 You're All Set!

**Start all 3 components and use KiranaIQ on both devices!**

For detailed instructions, see:
- `RUN_ON_ALL_DEVICES.md` - Complete setup
- `START_ALL.md` - Quick reference

---

**Tagline**: *"We don't help you make more money. We help you stop losing it."*


