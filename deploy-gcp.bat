@echo off
chcp 65001 > nul
title Azamino GCP Deployer
echo ===================================================
echo   Azamino Care Food GCP (App Engine) Deployer
echo ===================================================
echo.

:: Setup environment variables
set PROJECT_ID=cloudvisionapi-501907
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot
set PATH=C:\Users\FATES\.gemini\antigravity\scratch\azamino_homepage\maven\apache-maven-3.9.6\bin;C:\Program Files\nodejs;%PATH%

echo [1/4] Building React Frontend...
cd frontend
call npm.cmd run build
if %ERRORLEVEL% neq 0 (
    echo [Error] Frontend build failed!
    pause
    exit /b %ERRORLEVEL%
)
cd ..

echo.
echo [2/4] Syncing Frontend Assets to Backend Static Directory...
:: Remove old static assets if any
if exist backend\src\main\resources\static rmdir /s /q backend\src\main\resources\static
mkdir backend\src\main\resources\static
:: Copy build output to backend static resources
xcopy /s /e /y frontend\dist\* backend\src\main\resources\static\
if %ERRORLEVEL% neq 0 (
    echo [Error] Failed to copy static assets!
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [3/4] Packaging Spring Boot Backend JAR...
cd backend
call mvn.cmd clean package -DskipTests
if %ERRORLEVEL% neq 0 (
    echo [Error] Backend packaging failed!
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [4/4] Deploying to Google App Engine...
:: Run deploy command
call gcloud.cmd app deploy app.yaml --project=%PROJECT_ID% --quiet
if %ERRORLEVEL% neq 0 (
    echo [Error] GCP Deployment failed!
    pause
    exit /b %ERRORLEVEL%
)
cd ..

echo.
echo ===================================================
echo   Deployment Completed Successfully!
echo   You can access the app via Google App Engine.
echo ===================================================
pause
