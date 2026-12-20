@echo off
cd /d "%~dp0"
title GitHub Push - Global Macro Briefing

echo ========================================================
echo   [Global Macro Briefing] GitHub Push and Deploy
echo ========================================================
echo.

git config user.name "successjo0528-ux"
git config user.email "successjo0528@gmail.com"

git init
git branch -M main

git remote remove origin >nul 2>&1
git remote add origin https://github.com/successjo0528-ux/Global_Macro_Briefing.git

echo [*] Staging all files...
git add .

echo [*] Committing...
git commit -m "Deploy Global Macro Briefing v3.0" >nul 2>&1

echo.
echo [*] Pushing to GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================================
    echo   [OK] GitHub upload completed!
    echo ========================================================
) else (
    echo.
    echo ========================================================
    echo   [INFO] Please check repository permissions or remote status.
    echo ========================================================
)

echo.
pause
