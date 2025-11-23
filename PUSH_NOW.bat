@echo off
echo ========================================
echo 🚀 Push to GitHub - Simple Method
echo ========================================
echo.
echo Repository: https://github.com/chiragporwal58-afk/KiranaIQ
echo.
echo ========================================
echo Get GitHub Token (30 seconds)
echo ========================================
echo.
echo 1. Open: https://github.com/settings/tokens/new
echo 2. Name: KiranaIQ
echo 3. Check: repo
echo 4. Generate token
echo 5. COPY THE TOKEN
echo.
echo ========================================
echo Enter Token
echo ========================================
echo.
set /p TOKEN="Paste your GitHub token: "

echo.
echo ========================================
echo Pushing to GitHub...
echo ========================================
echo.

git remote set-url origin https://%TOKEN%@github.com/chiragporwal58-afk/KiranaIQ.git
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✅ SUCCESS! Files pushed to GitHub!
    echo ========================================
    echo.
    echo View your code at:
    echo https://github.com/chiragporwal58-afk/KiranaIQ
    echo.
    echo Next: Deploy on Railway!
    echo.
) else (
    echo.
    echo ========================================
    echo ❌ Error pushing
    echo ========================================
    echo.
    echo Make sure:
    echo - Token is correct
    echo - Repository exists
    echo - You have access
    echo.
)

pause

