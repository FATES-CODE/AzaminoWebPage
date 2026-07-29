@echo off
chcp 65001 > nul
title Azamino Care Food Launcher
echo ===================================================
echo   Azamino Care Food Full-Stack Launcher
echo ===================================================
echo.
echo Setting up environment variables...

:: Set JAVA_HOME and Path for this terminal session
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot
set PATH=C:\Users\FATES\.gemini\antigravity\scratch\azamino_homepage\maven\apache-maven-3.9.6\bin;C:\Program Files\nodejs;%PATH%

echo.
echo Launching Spring Boot Backend...
:: Start the backend in a separate cmd window with UTF-8 support
start "Azamino Backend (Spring Boot)" cmd /k "chcp 65001 && echo Starting Spring Boot... && cd backend && mvn spring-boot:run"

echo.
echo Launching React Frontend...
:: Start the frontend in a separate cmd window with UTF-8 support
start "Azamino Frontend (React)" cmd /k "chcp 65001 && echo Starting React Dev Server... && cd frontend && npm run dev"

echo.
echo ===================================================
echo   Servers are launching in separate windows!
echo   - Backend: http://localhost:8080
echo   - Frontend: http://localhost:5173
echo.
echo   Press any key to exit this launcher window...
echo ===================================================
pause > nul

