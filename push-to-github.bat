@echo off
echo ========================================
echo Pushing KiranaIQ to GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo Initializing git...
git init

echo Adding all files...
git add .

echo Committing...
git commit -m "KiranaIQ - Complete application with web and mobile"

echo Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/chiragporwal58-afk/KiranaIQ.git

echo Pushing to GitHub...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo ✅ Code pushed to GitHub!
echo ========================================
echo.
echo Next steps:
echo 1. Go to railway.app
echo 2. Sign up with GitHub
echo 3. Deploy backend + frontend
echo.
pause

