@rem --------------------------------
@rem Visitor Management System
@rem Version 0.1.6
@rem File: start.bat
@rem Copyright: BigJ @2026
@rem --------------------------------

@echo off

echo ========================================
echo Visitor Management System
echo ========================================
echo.

echo Starting Backend...
start "Backend" cmd /k "cd /d %~dp0 && python -m uvicorn backend.main:app --reload --host 0.0.0.0"
timeout /t 3 > nul

echo Starting Visitor Kiosk...
start "Visitor Kiosk" cmd /k "cd /d %~dp0apps\visitor-kiosk && npm run dev -- --host 0.0.0.0"

echo Starting Host Portal...
start "Host Portal" cmd /k "cd /d %~dp0apps\host-portal && npm run dev -- --host 0.0.0.0"

timeout /t 5 > nul

start http://localhost:5173
start http://localhost:5174
start http://localhost:8000/docs

echo.
echo Backend      : http://localhost:8000
echo Visitor Kiosk: http://localhost:5173
echo Host Portal  : http://localhost:5174
echo.