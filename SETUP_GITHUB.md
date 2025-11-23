# 🔧 Setup GitHub Repository

## Your Repository
**https://github.com/chiragporwal58-afk/KiranaIQ**

---

## Step 1: Create Repository on GitHub (If Not Exists)

1. **Go to:** [github.com](https://github.com)
2. **Sign in** to your account
3. **Click:** "+" icon (top right) → "New repository"
4. **Repository name:** `KiranaIQ`
5. **Description:** "KiranaIQ - Profit Leak Detector for Kirana Stores"
6. **Visibility:** Public (or Private)
7. **DO NOT** initialize with README, .gitignore, or license
8. **Click:** "Create repository"

---

## Step 2: Initialize Git Locally

```bash
# Navigate to project folder
cd "C:\Users\chag poa\OneDrive\Desktop\qua"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "KiranaIQ - Complete application"
```

---

## Step 3: Connect to GitHub

```bash
# Add remote (replace with your actual username if different)
git remote add origin https://github.com/chiragporwal58-afk/KiranaIQ.git

# Verify
git remote -v
```

---

## Step 4: Push to GitHub

```bash
# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

**If asked for credentials:**
- Use GitHub Personal Access Token (not password)
- Or use GitHub Desktop app

---

## 🔑 GitHub Authentication

### Option 1: Personal Access Token

1. Go to GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token
4. Select scopes: `repo`
5. Copy token
6. Use token as password when pushing

### Option 2: GitHub Desktop

1. Download [GitHub Desktop](https://desktop.github.com)
2. Sign in
3. Add repository
4. Commit and push

---

## ✅ Verify

After pushing:
1. Go to: https://github.com/chiragporwal58-afk/KiranaIQ
2. You should see all your files
3. Repository is ready for deployment!

---

## 🚀 Then Deploy

Once code is on GitHub:
1. Go to [railway.app](https://railway.app)
2. Deploy from GitHub repo
3. Done!

