@echo off
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo Creating Python virtual environment...
    python -m venv .venv
)

call ".venv\Scripts\activate.bat"
python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt

start "Wellbeing Backend" cmd /k "cd /d "%~dp0backend" && python app.py"
start "" "%~dp0frontend\wellbeing_assistant.html"

echo.
echo Fullstack project is starting...
echo Backend: http://localhost:5000
echo Frontend: open the frontend HTML file in the browser
pause
