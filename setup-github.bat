@echo off
echo ========================================
echo Setting up GitHub Repository
echo ========================================
echo.

cd /d "%~dp0"

echo Step 1: Initializing git...
git init

echo.
echo Step 2: Adding all files...
git add .

echo.
echo Step 3: Committing...
git commit -m "KiranaIQ - Complete application with web and mobile"

echo.
echo Step 4: Setting up remote...
git remote remove origin 2>nul
git remote add origin https://github.com/chiragporwal58-afk/KiranaIQ.git

echo.
echo Step 5: Setting main branch...
git branch -M main

echo.
echo ========================================
echo ✅ Git setup complete!
echo ========================================
echo.
echo Next: Push to GitHub
echo.
echo If repository doesn't exist on GitHub:
echo 1. Go to github.com
echo 2. Create new repository: KiranaIQ
echo 3. Then run: git push -u origin main
echo.
echo If repository exists:
echo Run: git push -u origin main
echo.
pause

