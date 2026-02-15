#!/bin/bash

# Installation and Setup Script for Resume Parser

echo "Resume Parser - Installation Script"
echo "===================================="

# Backend Setup
echo -e "\n[1/5] Setting up Backend..."
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Download NLTK data
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords'); nltk.download('wordnet')"

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "Created .env file. Please update it with your Supabase credentials."
fi

cd ..

# Frontend Setup
echo -e "\n[2/5] Setting up Frontend..."
cd frontend

# Install dependencies
npm install

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    cp .env.local.example .env.local
    echo "Created .env.local file. Please update it with your Supabase and API configuration."
fi

cd ..

echo -e "\n[3/5] Installation Complete!"
echo -e "\n[4/5] Next Steps:"
echo "1. Update backend/.env with your Supabase credentials"
echo "2. Update frontend/.env.local with your Supabase and API configuration"
echo "3. Start backend: cd backend && python run.py"
echo "4. In another terminal, start frontend: cd frontend && npm run dev"
echo "5. Open http://localhost:3000 in your browser"

echo -e "\n[5/5] Documentation:"
echo "- See README.md for detailed setup instructions"
echo "- See ARCHITECTURE.md for system design"
echo "- See DEPLOYMENT.md for production deployment guide"

echo -e "\nSetup script completed!"
