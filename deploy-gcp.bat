@echo off
chcp 65001 > nul
title Azamino GCP Deployer (Cloud Run)
echo ===================================================
echo   Azamino Care Food GCP (Cloud Run) Deployer
echo ===================================================
echo.

:: Setup environment variables
set PROJECT_ID=cloudvisionapi-501907
set REGION=asia-northeast3
set SERVICE_NAME=azamino-carefood
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot
set PATH=C:\Users\FATES\.gemini\antigravity\scratch\azamino_homepage\maven\apache-maven-3.9.6\bin;C:\Program Files\nodejs;%PATH%

echo [1/3] Building React Frontend...
cd frontend
call npm.cmd run build
if %ERRORLEVEL% neq 0 (
    echo [Error] Frontend build failed!
    pause
    exit /b %ERRORLEVEL%
)
cd ..

echo.
echo [2/3] Syncing Frontend Assets to Backend Static Directory...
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
echo [3/3] Building and Deploying to Cloud Run (source-based)...
cd backend
:: gcloud run deploy --source combines Cloud Build + Deploy in one step
:: No need for separate 'gcloud builds submit' (avoids storage IAM issues)
call gcloud.cmd run deploy %SERVICE_NAME% ^
    --source . ^
    --platform managed ^
    --region %REGION% ^
    --port 8080 ^
    --memory 512Mi ^
    --cpu 1 ^
    --min-instances 0 ^
    --max-instances 2 ^
    --allow-unauthenticated ^
    --project=%PROJECT_ID% ^
    --quiet
if %ERRORLEVEL% neq 0 (
    echo [Error] Cloud Run deployment failed!
    pause
    exit /b %ERRORLEVEL%
)
cd ..

echo.
echo ===================================================
echo   Deployment Completed Successfully!
echo   Service URL will be displayed above by gcloud.
echo   (Format: https://%SERVICE_NAME%-xxxxx-%REGION%.a.run.app)
echo ===================================================
pause

