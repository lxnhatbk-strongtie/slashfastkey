@echo off
setlocal
cd /d "%~dp0"
where pythonw >nul 2>nul
if %errorlevel%==0 (
  start "" pythonw "%~dp0desktop\main.py" %*
) else (
  start "" python "%~dp0desktop\main.py" %*
)
