@echo off
echo ========================================
echo Starting KiranaIQ - All Components
echo ========================================
echo.
echo This will open 3 terminal windows:
echo 1. Backend Server
echo 2. Web Frontend
echo 3. Mobile App
echo.
pause

start "KiranaIQ Backend" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak >nul

start "KiranaIQ Web" cmd /k "cd frontend && npm run dev"
timeout /t 3 /nobreak >nul

start "KiranaIQ Mobile" cmd /k "cd mobile && npx expo start"

echo.
echo All components starting...
echo.
echo Backend: http://localhost:3000
echo Web: http://localhost:5173
echo Mobile: Check terminal for QR code
echo.
pause

