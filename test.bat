@rem --------------------------------
@rem Visitor Management System
@rem Version 0.1.7
@rem File: test.bat
@rem Copyright: BigJ @2026
@rem --------------------------------

@echo off
setlocal

set "ROOT=%~dp0"
pushd "%ROOT%" || exit /b 1

echo Checking PostgreSQL connection and required test data...
python -c "from packages.database.db_utils import get_connection; c=get_connection(); q=c.cursor(); q.execute('SELECT (SELECT COUNT(*) FROM hosts), (SELECT COUNT(*) FROM visitors), (SELECT COUNT(*) FROM visits), (SELECT COUNT(*) FROM signatures)'); counts=q.fetchone(); c.close(); print('Rows (hosts, visitors, visits, signatures):', counts); raise SystemExit(any(count < 5 for count in counts))"
if errorlevel 1 goto database_not_ready

curl.exe --fail --silent http://127.0.0.1:8000/ >nul 2>nul
if errorlevel 1 (
    echo Starting the backend API in a separate window...
    start "Visitor Management API - tests" /D "%ROOT%" cmd /k "python -m uvicorn backend.main:app --host 127.0.0.1"
)

set "WAIT_COUNT=0"

:wait_for_api
curl.exe --fail --silent http://127.0.0.1:8000/ >nul 2>nul
if not errorlevel 1 goto run_tests
set /a WAIT_COUNT+=1
if %WAIT_COUNT% geq 30 goto api_not_ready
ping.exe -n 2 127.0.0.1 >nul
goto wait_for_api

:run_tests
echo.
echo Running backend and kiosk tests...
pushd "%ROOT%test_automation" || goto test_directory_error
call npm run test:all
set "TEST_RESULT=%ERRORLEVEL%"
popd
popd
exit /b %TEST_RESULT%

:database_not_ready
echo.
echo PostgreSQL is unavailable, the schema is missing, or fewer than five
echo hosts, visitors, visits, or signatures are present.
echo Check the root .env and database setup instructions in
echo test_automation\README.md, then run this file again.
popd
exit /b 1

:api_not_ready
echo.
echo The API did not become available at http://127.0.0.1:8000.
echo Check the backend window for startup errors.
popd
exit /b 1

:test_directory_error
echo Could not enter the test_automation directory.
popd
exit /b 1