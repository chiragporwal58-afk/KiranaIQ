# 🚀 Deploy from GitHub Repository

## Your Repository
**GitHub:** https://github.com/chiragporwal58-afk/KiranaIQ

---

## ⚡ Quick Deploy: Railway (10 Minutes)

### Step 1: Push Code to GitHub

```bash
# Initialize git (if not done)
git init
git add .
git commit -m "KiranaIQ - Complete application"

# Add your GitHub repository
git remote add origin https://github.com/chiragporwal58-afk/KiranaIQ.git
git branch -M main
git push -u origin main
```

---

### Step 2: Deploy on Railway

1. **Go to:** [railway.app](https://railway.app)
2. **Sign up** with GitHub (one-click)
3. **Click:** "New Project"
4. **Select:** "Deploy from GitHub repo"
5. **Choose:** `chiragporwal58-afk/KiranaIQ`

---

### Step 3: Deploy Backend

1. Railway shows your repo
2. **Click:** "New Service"
3. **Select:** Your GitHub repo
4. **Set Root Directory:** `backend`
5. Railway auto-detects Node.js ✅
6. **Click:** "Deploy"
7. **Wait 2-3 minutes**
8. **Copy the URL** (e.g., `https://kirana-iq-backend-production.up.railway.app`)

---

### Step 4: Deploy Frontend

1. **Same project** → "New Service"
2. **Select:** Your GitHub repo
3. **Set Root Directory:** `frontend`
4. **Set Build Command:** `npm run build`
5. **Set Start Command:** `npm run preview`
6. **Add Environment Variable:**
   - **Key:** `VITE_API_URL`
   - **Value:** `https://your-backend-url.railway.app/api`
   - (Use the URL from Step 3)
7. **Click:** "Deploy"
8. **Wait 2-3 minutes**

✅ **Your frontend:** `https://kirana-iq-frontend-production.up.railway.app`

---

### Step 5: Update CORS

After deployment, update backend to allow your frontend:

1. Go to Railway → Backend service
2. **Variables** tab
3. **Add:**
   - `FRONTEND_URL` = `https://kirana-iq-frontend-production.up.railway.app`
4. **Redeploy** backend

Or edit `backend/server.js` and add your frontend URL to `allowedOrigins`.

---

## ✅ You're Live!

**Backend:** `https://your-backend.railway.app`  
**Frontend:** `https://your-frontend.railway.app`

**Both connect directly!** Just open the frontend URL in browser.

---

## 📱 Update Mobile

Edit `mobile/App.js`:
```javascript
const API_BASE_URL = 'https://your-backend.railway.app/api';
```

---

## 🔗 Single Link Access

After deployment:
- **Web:** Just use your frontend URL
- **Mobile:** Update API URL in `mobile/App.js`

**That's it!** Your app is deployed and connected! 🎉

---

## 💡 Pro Tips

1. **Railway auto-detects** Node.js - no config needed
2. **Environment variables** are set in Railway dashboard
3. **Both services** in same project = easy management
4. **Automatic HTTPS** - no SSL setup needed
5. **Free tier** available for testing

---

**Ready?** Push to GitHub and deploy on Railway! 🚀

