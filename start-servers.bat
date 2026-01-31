@echo off
echo ========================================
echo STUDIO IN D-TALE Website - Starting...
echo ========================================
echo.

echo Starting Backend Server...
start cmd /k "cd backend && npm start"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo Both servers are starting!
echo ========================================
echo.
echo Backend:  http://52.66.134.139:5002
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause > nul
