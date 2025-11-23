# 🚂 Deploy to Railway - Complete Guide

## Your GitHub Repository
**https://github.com/chiragporwal58-afk/KiranaIQ**

---

## Step 1: Push Code to GitHub

### Option A: Use the Script
Double-click: `push-to-github.bat`

### Option B: Manual Commands
```bash
git init
git add .
git commit -m "KiranaIQ - Complete application"
git remote add origin https://github.com/chiragporwal58-afk/KiranaIQ.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy on Railway

### 2.1 Sign Up
1. Go to **[railway.app](https://railway.app)**
2. Click **"Start a New Project"**
3. **Sign up with GitHub** (one-click)
4. Authorize Railway

### 2.2 Create Project
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Find: **`chiragporwal58-afk/KiranaIQ`**
4. Click **"Deploy Now"**

---

## Step 3: Deploy Backend

1. Railway shows your repository
2. Click **"New Service"** (or "Add Service")
3. Select **"GitHub Repo"**
4. Choose your repo: **`chiragporwal58-afk/KiranaIQ`**
5. **IMPORTANT:** In settings, set **"Root Directory"** to `backend`
6. Railway auto-detects Node.js ✅
7. Click **"Deploy"**
8. Wait 2-3 minutes
9. **Copy the URL** when ready
   - Example: `https://kirana-iq-backend-production.up.railway.app`

---

## Step 4: Deploy Frontend

1. In **same Railway project**, click **"New Service"**
2. Select **"GitHub Repo"**
3. Choose: **`chiragporwal58-afk/KiranaIQ`**
4. **Set Root Directory:** `frontend`
5. **Set Build Command:** `npm run build`
6. **Set Start Command:** `npm run preview`
7. **Add Environment Variable:**
   - Click **"Variables"** tab
   - **Add:**
     - **Key:** `VITE_API_URL`
     - **Value:** `https://your-backend-url.railway.app/api`
     - (Use the backend URL from Step 3)
8. Click **"Deploy"**
9. Wait 2-3 minutes

✅ **Your frontend URL:** `https://kirana-iq-frontend-production.up.railway.app`

---

## Step 5: Update CORS (Important!)

After getting your frontend URL:

1. Go to Railway dashboard
2. Select **backend service**
3. Go to **"Variables"** tab
4. **Add:**
   - **Key:** `FRONTEND_URL`
   - **Value:** `https://kirana-iq-frontend-production.up.railway.app`
   - (Your frontend URL from Step 4)
5. **Redeploy** backend (or it auto-redeploys)

**OR** manually edit `backend/server.js` and add your frontend URL to `allowedOrigins` array.

---

## Step 6: Test Deployment

1. **Backend:** Open `https://your-backend.railway.app/api/health`
   - Should see: `{"status":"ok","message":"KiranaIQ API is running"}`

2. **Frontend:** Open `https://your-frontend.railway.app`
   - Should load the dashboard
   - Should connect to backend automatically!

---

## ✅ You're Live!

**Backend:** `https://your-backend.railway.app`  
**Frontend:** `https://your-frontend.railway.app`

**Both connect directly!** Just open the frontend URL in any browser.

---

## 📱 Update Mobile App

After deployment, update `mobile/App.js`:

```javascript
const API_BASE_URL = 'https://your-backend.railway.app/api';
```

Then rebuild mobile app or use web version.

---

## 🔗 Single Link Access

**Your deployed frontend URL works everywhere:**
- ✅ Laptop browser
- ✅ Phone browser
- ✅ Tablet browser
- ✅ Any device!

Just bookmark: `https://your-frontend.railway.app`

---

## 🎯 What You Get

- ✅ **Backend API:** Fully functional
- ✅ **Web App:** Beautiful, responsive UI
- ✅ **Mobile Access:** Works in phone browser
- ✅ **Automatic HTTPS:** Secure connections
- ✅ **Auto-deploy:** Updates on git push

---

## 💡 Pro Tips

1. **Railway auto-detects** everything - minimal config needed
2. **Environment variables** are in Railway dashboard
3. **Both services** in one project = easy management
4. **Free tier** available for testing
5. **Automatic HTTPS** - no SSL setup

---

## 🐛 Troubleshooting

### Frontend can't connect
- Check `VITE_API_URL` environment variable
- Verify backend is running
- Check CORS settings

### Build fails
- Check Railway build logs
- Verify all dependencies
- Check for syntax errors

### CORS errors
- Add frontend URL to backend CORS
- Set `FRONTEND_URL` environment variable
- Redeploy backend

---

**Ready?** Push to GitHub and deploy on Railway! 🚀

Your app will be live and connected in minutes!

