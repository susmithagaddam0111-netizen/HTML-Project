@echo off
title TaskFlow Live Demo Server
echo ===================================================
echo   TaskFlow SaaS Landing Page – Local Server
echo ===================================================
echo.

:: Check for Python installation
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Python was not found in your system environment PATH.
    echo Please download and install Python from: https://www.python.org/
    echo Make sure to check the option "Add Python.exe to PATH" during setup.
    echo.
    pause
    exit /b 1
)

echo [INFO] Python detected successfully.
echo [INFO] Starting web server on port 3000...
echo [INFO] Opening http://localhost:3000 in your browser...
echo.
echo Press Ctrl+C in this command window to stop the server at any time.
echo.

:: Open default browser to the localhost address
start http://localhost:3000

:: Start the Python built-in static server
python -m http.server 3000
