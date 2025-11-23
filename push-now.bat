@echo off
echo ========================================
echo Pushing to GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo Checking git status...
git status

echo.
echo ========================================
echo Pushing to GitHub...
echo ========================================
echo.

git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✅ Successfully pushed to GitHub!
    echo ========================================
    echo.
    echo Your code is now at:
    echo https://github.com/chiragporwal58-afk/KiranaIQ
    echo.
    echo Next: Deploy on Railway!
    echo.
) else (
    echo.
    echo ========================================
    echo ⚠️ Push failed - Authentication needed
    echo ========================================
    echo.
    echo Options:
    echo 1. Use GitHub Personal Access Token
    echo 2. Use GitHub Desktop app
    echo.
    echo See PUSH_TO_GITHUB.md for details
    echo.
)

pause

