@echo off
setlocal
title Update Civic project on GitHub

rem Run from a copy, because an update from GitHub may replace this file while it runs
if /i not "%~1"=="run" (
  copy /y "%~f0" "%TEMP%\civic_publish.bat" >nul
  call "%TEMP%\civic_publish.bat" run "%~dp0."
  exit /b
)
cd /d "%~2"

set "REPO=Civic-EG-Living-Manual"
set "FIRST="

where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed on this computer.
  echo Get it from https://git-scm.com/download/win and run this again.
  goto fail
)

if not exist ".git" (
  echo First time setup...
  git init -b main || goto fail
)
git rev-parse --verify -q HEAD >nul 2>nul || set "FIRST=1"

rem Whose GitHub is this going to? Asked once, then remembered in this folder
set "OWNER="
for /f "delims=" %%A in ('git config --local civic.owner 2^>nul') do set "OWNER=%%A"
if not defined OWNER set /p "OWNER=Your GitHub user name: "
if not defined OWNER goto fail
git config --local civic.owner "%OWNER%"
set "URL=https://github.com/%OWNER%/%REPO%.git"

git config user.name >nul 2>nul || git config user.name "%OWNER%"
git config user.email >nul 2>nul || git config user.email "%OWNER%@users.noreply.github.com"

git remote get-url origin >nul 2>nul || git remote add origin "%URL%"
git remote set-url origin "%URL%"

rem Make sure the repository exists on GitHub
git ls-remote origin >nul 2>nul
if errorlevel 1 (
  where gh >nul 2>nul
  if not errorlevel 1 (
    echo Creating a private repository on your GitHub...
    gh repo create "%OWNER%/%REPO%" --private
  )
)
git ls-remote origin >nul 2>nul
if errorlevel 1 (
  echo.
  echo The repository isn't on your GitHub yet, or you aren't signed in.
  echo A page will open. Leave the README, .gitignore and license boxes off,
  echo press Create repository, then come back here.
  start "" "https://github.com/new?name=%REPO%&visibility=private"
  pause
  git ls-remote origin
  if errorlevel 1 (
    echo Still can't reach it. Check that you're signed in to GitHub as %OWNER%.
    goto fail
  )
)

if defined FIRST (
  call :link
  if errorlevel 1 goto fail
)

git add -A || goto fail
git diff --cached --quiet
if errorlevel 1 (
  echo.
  echo What changed? Type a short note, or press Enter to use today's date.
  set "MSG="
  set /p "MSG=> "
  setlocal EnableDelayedExpansion
  if not defined MSG set "MSG=Update !date! !time:~0,5!"
  > "%TEMP%\civic_msg.txt" echo(!MSG!
  endlocal
  git commit -F "%TEMP%\civic_msg.txt" || goto fail
  del "%TEMP%\civic_msg.txt" >nul 2>nul
) else (
  echo No new changes on this computer.
)

rem Get anything added from somewhere else first, so nothing is lost
git ls-remote --exit-code --heads origin main >nul 2>nul
if not errorlevel 1 (
  git pull --rebase origin main
  if errorlevel 1 (
    git rebase --abort >nul 2>nul
    echo.
    echo The same lines were changed here and on GitHub, so nothing was uploaded.
    echo Your files are safe. Ask for help putting the two together.
    goto fail
  )
)

git push -u origin main || goto fail
echo.
echo Done. See it at https://github.com/%OWNER%/%REPO%
pause
exit /b 0

:fail
echo.
echo It didn't finish. Read the message above, then try again.
pause
exit /b 1

:link
rem First run: connect this folder to the history that is already on GitHub
git ls-remote --exit-code --heads origin main >nul 2>nul
if errorlevel 1 exit /b 0
git fetch origin main || exit /b 1
git reset -q origin/main || exit /b 1
git diff --quiet
if not errorlevel 1 exit /b 0
echo.
echo Some files here are different from the ones on GitHub:
git --no-pager diff --stat
echo.
echo G = use the GitHub version    M = keep mine and upload it
choice /c GM /n /m "Press G or M: "
if errorlevel 2 exit /b 0
git stash push -m "My files before using the GitHub version" || exit /b 1
echo Your versions were set aside. To get them back, run: git stash pop
exit /b 0
