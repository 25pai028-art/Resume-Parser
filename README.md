# Resume Parser - HR Screening Tool

An advanced NLP-based resume parser application designed for Human Resource Managers. This system helps screen resumes by matching them against job descriptions and specified keywords.

## 🎯 Features

- **Resume Parsing**: Extract skills, experience, roles, and contact information from resumes
- **Job Matching**: Match resumes against job descriptions using TF-IDF and cosine similarity
- **Keyword Search**: Search resumes for specific skills and keywords
- **Multi-format Support**: Parse TXT and PDF resumes
- **User Authentication**: Secure login with Supabase
- **Responsive UI**: Modern, user-friendly interface built with Next.js

## 🛠️ Tech Stack

### Frontend
- **Next.js 13+** - React framework with SSR
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Dropzone** - File upload
- **Axios** - HTTP client
- **Supabase Auth** - Authentication

### Backend
- **Python 3.9+** - Core language
- **Flask** - Web framework
- **NLTK** - Natural Language Processing
- **spaCy** - NLP processing
- **scikit-learn** - Machine learning (TF-IDF, similarity metrics)
- **PyPDF2** - PDF processing
- **Supabase** - Database and auth

### Deployment
- **Vercel** - Frontend hosting
- **Render** - Backend hosting
- **Supabase** - Database and authentication

## 📦 Project Structure

```
Resume_praser/
├── backend/
│   ├── app/
│   │   ├── utils/
│   │   │   ├── nlp_processor.py       # NLP text processing
│   │   │   ├── resume_parser.py       # Resume parsing logic
│   │   │   ├── pdf_handler.py         # PDF extraction
│   │   │   └── __init__.py
│   │   ├── routes/
│   │   │   ├── api_routes.py          # API endpoints
│   │   │   └── __init__.py
│   │   └── __init__.py                # Flask app initialization
│   ├── requirements.txt               # Python dependencies
│   ├── run.py                         # Application entry point
│   ├── .env.example                   # Environment variables template
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx              # Home page
│   │   │   ├── auth/page.tsx         # Sign in page
│   │   │   ├── signup/page.tsx       # Sign up page
│   │   │   ├── dashboard/page.tsx    # Main dashboard
│   │   │   ├── layout.tsx            # Root layout
│   │   │   └── globals.css           # Global styles
│   │   ├── components/
│   │   │   ├── AuthForm.tsx          # Authentication form
│   │   │   ├── FileUpload.tsx        # File upload component
│   │   │   └── MatchResult.tsx       # Results display
│   │   └── lib/
│   │       ├── supabase.ts           # Supabase client
│   │       └── api.ts                # API client
│   ├── package.json
│   ├── next.config.js
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── .env.local.example
│   └── .gitignore
│
└── README.md                          # This file
```

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 16+
- Git
- Supabase account
- Vercel account (for deployment)
- Render account (for deployment)

### Backend Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Resume_praser/backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Download NLTK data:
```bash
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords'); nltk.download('wordnet')"
```

5. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

6. Update `.env` with your Supabase credentials:
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_api_key
SECRET_KEY=your_secret_key_here
```

7. Run the Flask server:
```bash
python run.py
```

The backend will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd ../frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` from `.env.local.example`:
```bash
cp .env.local.example .env.local
```

4. Update `.env.local` with your configuration:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000
```

5. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Login User
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Resume Endpoints

#### Parse Resume (Text)
```bash
POST /api/resume/parse
Content-Type: application/json

{
  "text": "Resume text content..."
}
```

#### Parse Resume (File)
```bash
POST /api/resume/parse
Content-Type: multipart/form-data

Form Data:
  file: <resume.pdf or resume.txt>
```

### Matching Endpoints

#### Match with Job Description
```bash
POST /api/match/job-description
Content-Type: application/json

{
  "resume_text": "Resume content...",
  "job_description": "Job description..."
}

Response:
{
  "success": true,
  "data": {
    "similarity_score": 0.85,
    "match_percentage": 80.5,
    "matched_skills": ["Python", "React", "AWS"],
    "missing_skills": ["Kubernetes", "Docker"],
    "resume_data": { ... },
    "job_requirements": { ... }
  }
}
```

#### Match with Keywords
```bash
POST /api/match/keywords
Content-Type: application/json

{
  "resume_text": "Resume content...",
  "keywords": ["Python", "React", "AWS", "Git"]
}

Response:
{
  "success": true,
  "data": {
    "matched_keywords": ["Python", "React", "AWS"],
    "missing_keywords": ["Git"],
    "match_percentage": 75.0,
    "total_keywords": 4
  }
}
```

#### Extract Job Keywords
```bash
POST /api/match/extract-job-keywords
Content-Type: application/json

{
  "job_description": "Job description text..."
}

Response:
{
  "success": true,
  "data": {
    "required_skills": ["Python", "React"],
    "roles": ["Senior Software Engineer"],
    "experience_requirements": { ... }
  }
}
```

## 🔑 Key Components

### NLP Processor (`nlp_processor.py`)
- Text tokenization
- Stopword removal
- Lemmatization and stemming
- Spelling correction using Levenshtein distance
- Text cleaning

### Resume Parser (`resume_parser.py`)
- Extract contact information (email, phone, LinkedIn)
- Extract technical skills
- Extract experience details
- Identify job roles
- Complete resume parsing

### Resume-Job Matcher (`resume_parser.py`)
- Calculate TF-IDF similarity scores
- Match skills and keywords
- Generate match percentages
- Extract job requirements

## 🌐 Supabase Setup

1. Create a Supabase project at [https://supabase.com](https://supabase.com)

2. Create the following tables:

**users table:**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**resumes table:**
```sql
CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  filename TEXT NOT NULL,
  content TEXT NOT NULL,
  parsed_data JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**job_descriptions table:**
```sql
CREATE TABLE job_descriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  extracted_keywords JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

3. Get your project URL and API key from the Supabase dashboard

## 📤 Deployment

### Deploy Backend to Render

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### Deploy Frontend to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

## 🧪 Testing

### Test Resume Parsing
```bash
curl -X POST http://localhost:5000/api/resume/parse \
  -H "Content-Type: application/json" \
  -d '{"text": "John Doe, Senior Python Developer with 5+ years experience. Skills: Python, Django, PostgreSQL, AWS."}'
```

### Test Job Matching
```bash
curl -X POST http://localhost:5000/api/match/job-description \
  -H "Content-Type: application/json" \
  -d '{
    "resume_text": "Python developer with experience in web development",
    "job_description": "We are looking for a Python developer with Django experience"
  }'
```

## 📝 NLP Concepts Used

1. **Tokenization** - Breaking text into words/sentences
2. **Stopword Removal** - Filtering common words
3. **Lemmatization** - Converting words to base form
4. **Stemming** - Reducing words to root form
5. **Spelling Correction** - Using Levenshtein distance
6. **TF-IDF** - Term Frequency-Inverse Document Frequency
7. **Cosine Similarity** - Measuring document similarity

## 🔐 Security Considerations

- Use environment variables for sensitive data
- Enable CORS only for trusted domains
- Implement rate limiting
- Validate and sanitize all inputs
- Use HTTPS for production
- Store passwords securely with Supabase Auth

## 🐛 Troubleshooting

### NLTK Data Not Found
```bash
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords'); nltk.download('wordnet')"
```

### PDF Extraction Issues
Ensure PyPDF2 is installed and the PDF is not corrupted

### CORS Errors
Update the CORS_ORIGINS in backend `.env` file

## 📚 References

- [NLTK Documentation](https://www.nltk.org/)
- [spaCy Documentation](https://spacy.io/)
- [scikit-learn](https://scikit-learn.org/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [Supabase Documentation](https://supabase.com/docs)

## 📄 License

This project is created for educational purposes.

## 👥 Authors

Created as part of an NLP assignment for HR technology development.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Note**: Remember to update all `.env.example` files with your actual configuration before deployment.
