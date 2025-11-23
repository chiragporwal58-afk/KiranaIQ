# 🚀 Deploy KiranaIQ from GitHub Repository

## 📋 Your Repository
**GitHub:** https://github.com/chiragporwal58-afk/KiranaIQ

---

## ⚡ Option 1: Railway (Easiest - Deploy Both Together)

### Step 1: Push Code to GitHub

```bash
# Initialize git (if not done)
git init
git add .
git commit -m "Initial commit - KiranaIQ"

# Add your GitHub repository
git remote add origin https://github.com/chiragporwal58-afk/KiranaIQ.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Railway

1. **Go to:** [railway.app](https://railway.app)
2. **Sign up** with GitHub
3. **Click:** "New Project"
4. **Select:** "Deploy from GitHub repo"
5. **Choose:** Your repository `chiragporwal58-afk/KiranaIQ`

### Step 3: Deploy Backend

1. Railway will detect your repo
2. **Click:** "New Service"
3. **Select:** `backend` folder
4. Railway auto-detects Node.js
5. **Add Environment Variable:**
   - `NODE_ENV=production`
6. **Deploy!**
7. **Copy the URL** (e.g., `https://kirana-iq-backend.railway.app`)

### Step 4: Deploy Frontend

1. **In same project**, click "New Service"
2. **Select:** `frontend` folder
3. **Set:**
   - **Build Command:** `npm run build`
   - **Start Command:** `npm run preview`
4. **Add Environment Variable:**
   - `VITE_API_URL` = `https://kirana-iq-backend.railway.app/api`
   - (Use the backend URL from Step 3)
5. **Deploy!**

✅ **Both deployed!** Frontend will be at: `https://kirana-iq-frontend.railway.app`

---

## 🌐 Option 2: Render (Free, Easy)

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy on Render

1. **Go to:** [render.com](https://render.com)
2. **Sign up** with GitHub
3. **Click:** "New +" → "Web Service"
4. **Connect** your repository

### Step 3: Deploy Backend

1. **Select:** `backend` folder
2. **Set:**
   - **Name:** `kirana-iq-backend`
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. **Add Environment:**
   - `NODE_ENV=production`
4. **Deploy!**
5. **Copy URL:** `https://kirana-iq-backend.onrender.com`

### Step 4: Deploy Frontend

1. **New Web Service**
2. **Select:** `frontend` folder
3. **Set:**
   - **Name:** `kirana-iq-frontend`
   - **Environment:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run preview`
4. **Add Environment:**
   - `VITE_API_URL=https://kirana-iq-backend.onrender.com/api`
5. **Deploy!**

✅ **Done!** Frontend: `https://kirana-iq-frontend.onrender.com`

---

## 🎯 Option 3: Vercel (Frontend) + Railway (Backend)

### Backend: Railway
- Follow Railway steps above
- Get backend URL

### Frontend: Vercel

1. **Go to:** [vercel.com](https://vercel.com)
2. **Sign up** with GitHub
3. **Import** your repository
4. **Configure:**
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. **Environment Variables:**
   - `VITE_API_URL` = `https://your-backend.railway.app/api`
6. **Deploy!**

✅ Frontend: `https://kirana-iq.vercel.app`

---

## 📱 Update Mobile App

After deployment, update `mobile/App.js`:

```javascript
const API_BASE_URL = 'https://your-backend.railway.app/api';
// Or: 'https://kirana-iq-backend.onrender.com/api'
```

---

## ✅ Quick Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed (Railway/Render)
- [ ] Frontend deployed (Railway/Render/Vercel)
- [ ] Environment variables set
- [ ] API URLs updated
- [ ] Test deployed app

---

## 🔗 After Deployment

You'll have:
- **Backend:** `https://kirana-iq-backend.railway.app` (or Render URL)
- **Frontend:** `https://kirana-iq-frontend.railway.app` (or Vercel URL)
- **Single Link:** Just use the frontend URL - it connects to backend automatically!

---

## 💡 Recommended: Railway

**Why Railway:**
- ✅ Deploy both in one place
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Easy environment variables
- ✅ GitHub integration

**Steps:**
1. Push to GitHub
2. Connect Railway to GitHub
3. Deploy backend
4. Deploy frontend
5. Done!

---

**Ready to deploy?** Follow the steps above! 🚀

