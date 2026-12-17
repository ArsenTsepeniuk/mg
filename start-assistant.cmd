@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  python -m venv .venv
  if errorlevel 1 goto failed
)
".venv\Scripts\python.exe" -c "import fastapi,uvicorn,sqlalchemy,jwt,httpx; from server.assistant import router" 2>nul
if errorlevel 1 (
  ".venv\Scripts\python.exe" -m pip install -r server\requirements.txt
  if errorlevel 1 goto failed
)
".venv\Scripts\python.exe" -m uvicorn server.main:app --host 127.0.0.1 --port 8000
if errorlevel 1 goto failed
exit /b 0
:failed
echo Check Python, dependencies and whether port 8000 is already in use.
pause
exit /b 1
