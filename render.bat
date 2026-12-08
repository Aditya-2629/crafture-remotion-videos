@echo off
REM Double-click this file on Windows.
REM It unzips nothing — just renders all 3 videos from this folder.
REM Requires Node.js installed once. First run does npm install automatically.
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Rendering all 3 videos...
call npm run render:all
echo.
echo Done! Videos are in out\
echo   out\video1.mp4
echo   out\video2.mp4
echo   out\video3.mp4
pause
