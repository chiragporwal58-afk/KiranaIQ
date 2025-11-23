# 🚂 Deploy to Railway - Step by Step

## Your Repository
https://github.com/chiragporwal58-afk/KiranaIQ

---

## Step 1: Push Code to GitHub

```bash
# If not already pushed
git init
git add .
git commit -m "KiranaIQ - Complete app"
git remote add origin https://github.com/chiragporwal58-afk/KiranaIQ.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy on Railway

### 2.1 Sign Up
1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project"
3. Sign up with GitHub
4. Authorize Railway to access your repos

### 2.2 Create Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Find and select: `chiragporwal58-afk/KiranaIQ`
4. Click "Deploy Now"

---

## Step 3: Deploy Backend

1. Railway will show your repo
2. Click "New Service"
3. Select "GitHub Repo"
4. Choose your repo again
5. **Important:** Set "Root Directory" to `backend`
6. Railway auto-detects Node.js
7. Click "Deploy"
8. Wait for deployment (2-3 minutes)
9. **Copy the URL** (e.g., `https://kirana-iq-backend-production.up.railway.app`)

---

## Step 4: Deploy Frontend

1. In same Railway project, click "New Service"
2. Select "GitHub Repo"
3. Choose your repo
4. **Set Root Directory:** `frontend`
5. **Set Build Command:** `npm run build`
6. **Set Start Command:** `npm run preview`
7. **Add Environment Variable:**
   - Key: `VITE_API_URL`
   - Value: `https://your-backend-url.railway.app/api`
   - (Use the backend URL from Step 3)
8. Click "Deploy"
9. Wait for deployment

✅ **Frontend URL:** `https://kirana-iq-frontend-production.up.railway.app`

---

## Step 5: Update CORS (Important!)

After getting your frontend URL, update backend CORS:

1. Go to Railway dashboard
2. Select backend service
3. Go to "Variables" tab
4. Add:
   - `FRONTEND_URL` = `https://kirana-iq-frontend-production.up.railway.app`
5. Update `backend/server.js` to use this variable

Or manually edit `backend/server.js` and add your frontend URL to allowedOrigins.

---

## Step 6: Test Deployment

1. **Backend:** Open `https://your-backend.railway.app/api/health`
2. **Frontend:** Open `https://your-frontend.railway.app`
3. **Test:** Frontend should connect to backend automatically!

---

## 📱 Update Mobile App

Edit `mobile/App.js`:
```javascript
const API_BASE_URL = 'https://your-backend.railway.app/api';
```

---

## ✅ You're Live!

- **Backend:** `https://your-backend.railway.app`
- **Frontend:** `https://your-frontend.railway.app`
- **Mobile:** Update API URL

**Both connect directly!** 🎉

---

## 🔧 Troubleshooting

### Frontend can't connect to backend
- Check CORS settings in backend
- Verify `VITE_API_URL` environment variable
- Check backend is running

### Build fails
- Check build logs in Railway
- Verify all dependencies in package.json
- Check for syntax errors

---

**That's it!** Your app is deployed and connected! 🚀

