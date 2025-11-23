# 🚀 Quick Deployment Summary

## ⚡ Fastest Way: Railway (Recommended)

### 1. Deploy Backend
- Go to [railway.app](https://railway.app)
- Sign up with GitHub
- New Project → Deploy from GitHub
- Select `backend` folder
- Done! Get your backend URL

### 2. Deploy Frontend
- Same Railway project → New Service
- Select `frontend` folder
- Set Build: `npm run build`
- Set Start: `npm run preview`
- Add env: `VITE_API_URL=https://your-backend.railway.app/api`
- Deploy!

### 3. Update Mobile
- Edit `mobile/App.js`
- Change API URL to your Railway backend URL

---

## 🌐 Alternative: Vercel + Railway

**Backend:** Railway (as above)  
**Frontend:** Vercel
- Push to GitHub
- Import to Vercel
- Set root: `frontend`
- Add env: `VITE_API_URL`
- Deploy!

---

## 📱 Mobile Options

1. **Expo Web:** `npx expo start --web`
2. **EAS Build:** `eas build --platform android`
3. **Update API URL** in `mobile/App.js`

---

## ✅ After Deployment

- Backend: `https://your-backend.railway.app`
- Frontend: `https://kirana-iq.vercel.app`
- Mobile: Update API URL

**See DEPLOYMENT_GUIDE.md for detailed steps!**

