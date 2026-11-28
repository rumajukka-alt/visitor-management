@rem --------------------------------
@rem Visitor Management System
@rem Version 0.1.2
@rem File: start.bat
@rem Copyright: BigJ @2026
@rem --------------------------------

@echo off

@echo off

echo ========================================
echo Visitor Management System
echo ========================================

echo Starting Backend...
start "Backend" cmd /k "cd /d %~dp0 && python -m uvicorn backend.main:app --reload"

timeout /t 3 > nul

echo Starting Visitor Kiosk...
start "Visitor Kiosk" cmd /k "cd /d %~dp0apps\visitor-kiosk && npm run dev"

timeout /t 5 > nul

start http://localhost:5173
start http://localhost:8000/docs

echo Done.