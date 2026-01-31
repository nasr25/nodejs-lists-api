@echo off
echo ========================================
echo Installing Node.js Oracle API
echo ========================================
echo.

echo Installing dependencies...
call npm install

echo.
echo ========================================
echo Installation complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit .env file with your Oracle credentials
echo 2. Update controllers/dataController.js with your view name
echo 3. Run: npm start
echo.
pause
