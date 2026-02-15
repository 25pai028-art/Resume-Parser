@echo off
REM Installation and Setup Script for Resume Parser (Windows)

echo Resume Parser - Installation Script (Windows)
echo ============================================

REM Backend Setup
echo.
echo [1/5] Setting up Backend...
cd backend

REM Create virtual environment
python -m venv venv
call venv\Scripts\activate.bat

REM Install dependencies
pip install -r requirements.txt

REM Download NLTK data
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords'); nltk.download('wordnet')"

REM Create .env file if it doesn't exist
if not exist ".env" (
    copy .env.example .env
    echo Created .env file. Please update it with your Supabase credentials.
)

cd ..

REM Frontend Setup
echo.
echo [2/5] Setting up Frontend...
cd frontend

REM Install dependencies
call npm install

REM Create .env.local if it doesn't exist
if not exist ".env.local" (
    copy .env.local.example .env.local
    echo Created .env.local file. Please update it with your Supabase and API configuration.
)

cd ..

echo.
echo [3/5] Installation Complete!
echo.
echo [4/5] Next Steps:
echo 1. Update backend\.env with your Supabase credentials
echo 2. Update frontend\.env.local with your Supabase and API configuration
echo 3. Start backend: cd backend && python run.py
echo 4. In another terminal, start frontend: cd frontend && npm run dev
echo 5. Open http://localhost:3000 in your browser

echo.
echo [5/5] Documentation:
echo - See README.md for detailed setup instructions
echo - See ARCHITECTURE.md for system design
echo - See DEPLOYMENT.md for production deployment guide

echo.
echo Setup script completed!
pause
