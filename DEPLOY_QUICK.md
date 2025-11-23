# ⚡ Quick Deploy Guide

## 🎯 Fastest Way: Railway (Recommended)

### Backend + Frontend in 10 Minutes

#### Step 1: Deploy Backend

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Select `backend` folder
6. Railway auto-detects and deploys!
7. Copy the URL (e.g., `https://kirana-iq-backend.railway.app`)

#### Step 2: Deploy Frontend

1. In same Railway project, click "New Service"
2. Select `frontend` folder
3. Set:
   - **Build Command:** `npm run build`
   - **Start Command:** `npm run preview`
4. Add Environment Variable:
   - `VITE_API_URL` = `https://kirana-iq-backend.railway.app/api`
5. Deploy!

**Done!** Your app is live at Railway's URL.

---

## 🌐 Alternative: Vercel (Frontend) + Railway (Backend)

### Backend on Railway:
- Follow Step 1 above
- Get backend URL

### Frontend on Vercel:

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Set:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Add Environment Variable:
   - `VITE_API_URL` = `https://your-backend.railway.app/api`
6. Deploy!

**Your app:** `https://kirana-iq.vercel.app`

---

## 📱 Mobile App: Expo

### Build for Production:

```bash
cd mobile

# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build
eas build --platform android
eas build --platform ios
```

### Or Use Expo Web:

```bash
cd mobile
expo start --web
```

Access at: `https://your-expo-url.web.app`

---

## 🔗 Update API URLs

### Frontend (`frontend/src/App.jsx`):
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
```

### Mobile (`mobile/App.js`):
```javascript
const API_BASE_URL = 'https://your-backend.railway.app/api';
```

---

## ✅ That's It!

**Backend:** Railway URL  
**Frontend:** Vercel URL  
**Mobile:** Expo build or web version

All accessible with single links! 🚀

