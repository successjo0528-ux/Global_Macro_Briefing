@echo off
cd /d "%~dp0"
title Global Macro Briefing Launcher

echo ========================================================
echo   [Global Macro Briefing] Morning Briefing v3.0
echo ========================================================
echo.
echo 1. Crawl latest data and launch local dashboard
echo 2. Open dashboard with existing data
echo 3. Crawl latest data only
echo 4. Sync latest data from GitHub (git pull) and launch (Recommended)
echo.
set /p opt="Select option (default: 4): "
if "%opt%"=="" set opt=4

if "%opt%"=="1" goto opt1
if "%opt%"=="2" goto opt2
if "%opt%"=="3" goto opt3
if "%opt%"=="4" goto opt4
goto opt4

:opt4
echo.
echo [1/2] Syncing latest briefing data from GitHub...
git pull origin main
echo.
echo [2/2] Starting local dashboard...
python launcher.py
goto end

:opt1
echo.
echo [1/2] Running market indicators and 2-track news crawler...
python crawler_runner.py
echo.
echo [2/2] Starting local dashboard...
python launcher.py
goto end

:opt2
echo.
echo Starting local dashboard...
python launcher.py
goto end

:opt3
echo.
echo Running crawler pipeline...
python crawler_runner.py
pause
goto end

:end
