@echo off
echo ========================================
echo Push to GitHub - Using Token
echo ========================================
echo.
echo Your repository: https://github.com/chiragporwal58-afk/KiranaIQ
echo.
echo ========================================
echo STEP 1: Get GitHub Token
echo ========================================
echo.
echo 1. Open this link in browser:
echo    https://github.com/settings/tokens/new
echo.
echo 2. Token name: KiranaIQ
echo 3. Expiration: 90 days
echo 4. Check: repo (all repository permissions)
echo 5. Click: Generate token
echo 6. COPY THE TOKEN (you won't see it again!)
echo.
pause
echo.
echo ========================================
echo STEP 2: Enter Your Token
echo ========================================
echo.
set /p GITHUB_TOKEN="Paste your GitHub token here: "
echo.
echo Pushing to GitHub...
echo.

git remote set-url origin https://%GITHUB_TOKEN%@github.com/chiragporwal58-afk/KiranaIQ.git
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✅ SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo Your code is now at:
    echo https://github.com/chiragporwal58-afk/KiranaIQ
    echo.
) else (
    echo.
    echo ========================================
    echo ❌ Push failed
    echo ========================================
    echo.
    echo Check:
    echo - Token is correct
    echo - Repository exists
    echo - You have write access
    echo.
)

pause

