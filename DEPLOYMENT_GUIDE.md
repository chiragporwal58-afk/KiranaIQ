# 🚀 KiranaIQ Deployment Guide

Complete guide to deploy KiranaIQ to production.

## 📋 Deployment Options

### Backend Options:
- **Heroku** (Easy, free tier available)
- **Railway** (Simple, good free tier)
- **Render** (Free tier, easy setup)
- **AWS/Azure** (Enterprise, more complex)
- **DigitalOcean** (Affordable, good performance)

### Web Frontend Options:
- **Vercel** (Recommended - Free, fast)
- **Netlify** (Free, easy)
- **GitHub Pages** (Free, simple)
- **AWS S3 + CloudFront** (Scalable)

### Mobile App:
- **Expo EAS Build** (Recommended)
- **App Store / Play Store** (Production)

---

## 🎯 Recommended: Quick Deploy (Heroku + Vercel)

### Step 1: Deploy Backend to Heroku

#### 1.1 Install Heroku CLI
```bash
# Download from: https://devcenter.heroku.com/articles/heroku-cli
# Or use: npm install -g heroku
```

#### 1.2 Prepare Backend for Deployment

Create `backend/Procfile`:
```
web: node server.js
```

Update `backend/package.json`:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

#### 1.3 Deploy to Heroku

```bash
cd backend

# Login to Heroku
heroku login

# Create app
heroku create kirana-iq-backend

# Set environment variables
heroku config:set NODE_ENV=production

# Deploy
git init
git add .
git commit -m "Initial commit"
git push heroku main

# Check status
heroku logs --tail
```

**Your backend will be at:** `https://kirana-iq-backend.herokuapp.com`

---

### Step 2: Deploy Web Frontend to Vercel

#### 2.1 Update API URL

Edit `frontend/src/App.jsx`:
```javascript
// For production, use your Heroku backend URL
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://kirana-iq-backend.herokuapp.com/api'
  : 'http://localhost:3000/api';
```

#### 2.2 Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
cd frontend
npm install -g vercel
vercel
```

**Option B: Using GitHub (Recommended)**
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Set root directory to `frontend`
5. Deploy!

**Your web app will be at:** `https://kirana-iq.vercel.app`

---

### Step 3: Update Mobile App API URL

Edit `mobile/App.js`:
```javascript
const API_BASE_URL = 'https://kirana-iq-backend.herokuapp.com/api';
```

---

## 🌐 Alternative: Deploy to Railway (Easier)

### Backend on Railway:

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Select your `backend` folder
6. Railway auto-detects Node.js
7. Add environment variable: `PORT` (Railway sets this automatically)
8. Deploy!

**Backend URL:** `https://your-app.railway.app`

### Frontend on Railway:

1. Create new service in same project
2. Select `frontend` folder
3. Set build command: `npm run build`
4. Set start command: `npm run preview`
5. Add environment variable:
   - `VITE_API_URL=https://your-backend.railway.app/api`
6. Deploy!

---

## 📱 Mobile App Deployment

### Option 1: Expo EAS Build (Recommended)

```bash
cd mobile

# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Configure
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

### Option 2: Build Locally

**Android:**
```bash
cd mobile
expo build:android
```

**iOS:**
```bash
cd mobile
expo build:ios
```

---

## 🔧 Production Configuration

### Backend Production Setup

Create `backend/.env`:
```
NODE_ENV=production
PORT=3000
```

Update `backend/server.js` to use environment variables:
```javascript
const PORT = process.env.PORT || 3000;
```

### Frontend Production Setup

Update `frontend/vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
```

---

## 🗄️ Database Setup (Production)

Currently using in-memory storage. For production, use:

### Option 1: MongoDB Atlas (Free)
1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Update backend to use MongoDB

### Option 2: PostgreSQL (Railway/Heroku)
- Heroku Postgres (add-on)
- Railway PostgreSQL (built-in)

---

## 📝 Deployment Checklist

### Backend:
- [ ] Environment variables set
- [ ] Database configured (if using)
- [ ] CORS configured for frontend domain
- [ ] Error handling in place
- [ ] Logging configured

### Frontend:
- [ ] API URL updated to production backend
- [ ] Environment variables set
- [ ] Build successful
- [ ] Assets optimized

### Mobile:
- [ ] API URL updated
- [ ] App icons configured
- [ ] Permissions set
- [ ] Build successful

---

## 🚀 Quick Deploy Scripts

### Deploy All (Heroku + Vercel)

```bash
# Backend
cd backend
heroku create kirana-iq-backend
git push heroku main

# Frontend
cd frontend
vercel --prod
```

---

## 🔗 Production URLs

After deployment, you'll have:
- **Backend:** `https://kirana-iq-backend.herokuapp.com`
- **Web App:** `https://kirana-iq.vercel.app`
- **Mobile:** Available via Expo or app stores

---

## 💡 Pro Tips

1. **Use environment variables** for API URLs
2. **Enable HTTPS** (automatic on Vercel/Heroku)
3. **Set up monitoring** (Heroku Metrics, Vercel Analytics)
4. **Use CDN** for static assets
5. **Enable caching** for better performance

---

## 🆘 Troubleshooting

### Backend Issues:
- Check Heroku logs: `heroku logs --tail`
- Verify environment variables
- Check database connection

### Frontend Issues:
- Check Vercel build logs
- Verify API URL is correct
- Check CORS settings on backend

---

**Ready to deploy?** Follow the steps above! 🚀

