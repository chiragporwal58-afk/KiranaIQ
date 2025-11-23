# 🚀 Deploy KiranaIQ Now - Step by Step

## ⚡ Fastest Method: Railway (10 Minutes)

### Step 1: Deploy Backend

1. **Go to:** [railway.app](https://railway.app)
2. **Sign up** with GitHub
3. **Click:** "New Project"
4. **Select:** "Deploy from GitHub repo"
5. **Connect** your repository
6. **Select** `backend` folder
7. **Railway auto-detects** Node.js and deploys!
8. **Copy the URL** (e.g., `https://kirana-iq-backend.railway.app`)

✅ Backend deployed!

---

### Step 2: Deploy Frontend

1. **In same Railway project**, click "New Service"
2. **Select** `frontend` folder
3. **Set Build Command:** `npm run build`
4. **Set Start Command:** `npm run preview`
5. **Add Environment Variable:**
   - Key: `VITE_API_URL`
   - Value: `https://your-backend.railway.app/api`
6. **Deploy!**

✅ Frontend deployed!

---

### Step 3: Update Mobile App

Edit `mobile/App.js`:
```javascript
const API_BASE_URL = 'https://your-backend.railway.app/api';
```

---

## 🌐 Alternative: Vercel (Frontend) + Railway (Backend)

### Backend: Railway
- Follow Step 1 above
- Get backend URL

### Frontend: Vercel

1. **Push code to GitHub** (if not already)
2. **Go to:** [vercel.com](https://vercel.com)
3. **Sign up** with GitHub
4. **Click:** "Add New Project"
5. **Import** your repository
6. **Configure:**
   - Root Directory: `frontend`
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
7. **Add Environment Variable:**
   - `VITE_API_URL` = `https://your-backend.railway.app/api`
8. **Deploy!**

✅ Your app: `https://kirana-iq.vercel.app`

---

## 📱 Mobile App Deployment

### Option 1: Expo Web (Easiest)

```bash
cd mobile
npx expo start --web
```

Access via Expo's web URL.

### Option 2: Build for App Stores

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

---

## 🔧 Important: Update API URLs

### After Deployment:

**Frontend** - Already configured to use `VITE_API_URL` environment variable

**Mobile** - Update `mobile/App.js`:
```javascript
const API_BASE_URL = 'https://your-backend.railway.app/api';
```

---

## ✅ Quick Checklist

- [ ] Backend deployed (Railway/Heroku)
- [ ] Frontend deployed (Vercel/Netlify)
- [ ] Environment variables set
- [ ] API URLs updated
- [ ] Test deployed app

---

## 🎯 Your Live URLs

After deployment:
- **Backend:** `https://your-backend.railway.app`
- **Web App:** `https://kirana-iq.vercel.app`
- **Mobile:** Expo build or web version

---

## 💡 Pro Tips

1. **Use Railway** - Easiest, free tier available
2. **Use Vercel** - Best for frontend, automatic HTTPS
3. **Set environment variables** - Don't hardcode URLs
4. **Test after deployment** - Make sure everything works
5. **Enable monitoring** - Track errors and performance

---

**Ready?** Follow the steps above and your app will be live in minutes! 🚀

