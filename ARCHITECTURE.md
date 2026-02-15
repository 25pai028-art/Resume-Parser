# System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     User Interface Layer                         │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Next.js Frontend (React)                                │   │
│  │  - Home Page                                             │   │
│  │  - Authentication (Sign In/Sign Up)                      │   │
│  │  - Dashboard (Resume Upload & Job Matching)             │   │
│  │  - Results Display                                       │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ HTTPS/REST API
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                     API Layer                                    │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Flask Backend (Python)                                  │   │
│  │  - Authentication Routes                                 │   │
│  │  - Resume Parsing Routes                                 │   │
│  │  - Job Matching Routes                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────┬───────────────────────────────────────────────┬──────────┘
       │                                               │
       │                                               │
┌──────▼──────────────────┐        ┌─────────────────▼───────┐
│   NLP Processing Layer   │        │   Data Layer            │
│                          │        │                         │
│ ┌──────────────────────┐ │        │ ┌─────────────────────┐ │
│ │ NLP Processor        │ │        │ │ Supabase            │ │
│ │ - Tokenization       │ │        │ │ - Users DB          │ │
│ │ - Lemmatization      │ │        │ │ - Resumes           │ │
│ │ - Stemming           │ │        │ │ - Job Descriptions  │ │
│ │ - Stop word removal  │ │        │ │ - Authentication    │ │
│ └──────────────────────┘ │        │ └─────────────────────┘ │
│ ┌──────────────────────┐ │        │                         │
│ │ Resume Parser        │ │        │                         │
│ │ - Extract skills     │ │        │                         │
│ │ - Extract experience │ │        │                         │
│ │ - Extract roles      │ │        │                         │
│ └──────────────────────┘ │        │                         │
│ ┌──────────────────────┐ │        │                         │
│ │ Job Matcher          │ │        │                         │
│ │ - TF-IDF similarity  │ │        │                         │
│ │ - Skill matching     │ │        │                         │
│ │ - Score calculation  │ │        │                         │
│ └──────────────────────┘ │        │                         │
│ ┌──────────────────────┐ │        │                         │
│ │ PDF Handler          │ │        │                         │
│ │ - PDF extraction     │ │        │                         │
│ └──────────────────────┘ │        │                         │
└──────────────────────────┘        └─────────────────────────┘
```

## Data Flow

### 1. User Registration/Login Flow
```
User Input (Email, Password)
        ↓
Frontend Form Validation
        ↓
POST /api/auth/register or /api/auth/login
        ↓
Backend Authentication
        ↓
Supabase User Creation/Verification
        ↓
JWT Token Generation
        ↓
Store Token in Frontend
        ↓
Redirect to Dashboard
```

### 2. Resume Upload & Parsing Flow
```
User Selects Resume File
        ↓
Frontend Validation (Size, Format)
        ↓
File Upload to Backend (multipart/form-data)
        ↓
Backend File Handling
        ↓
PDF/TXT Extraction
        ↓
NLP Processing:
  - Tokenization
  - Stop word removal
  - Lemmatization
        ↓
Resume Parser Extraction:
  - Skills
  - Experience
  - Roles
  - Contact Info
        ↓
Display Results in Frontend
```

### 3. Job Matching Flow
```
User Provides Resume + Job Description
        ↓
Frontend Sends Both Texts to Backend
        ↓
POST /api/match/job-description
        ↓
Backend Processing:
  - Extract job keywords
  - Parse resume content
  - Calculate TF-IDF scores
  - Calculate cosine similarity
  - Match skills
  - Calculate match percentage
        ↓
Return Results with:
  - Similarity Score
  - Match Percentage
  - Matched Skills
  - Missing Skills
        ↓
Frontend Displays Results Visually
```

### 4. Keyword Matching Flow
```
User Provides Resume + Keywords
        ↓
Frontend Splits Keywords (comma-separated)
        ↓
POST /api/match/keywords
        ↓
Backend Processing:
  - Search for each keyword in resume
  - Count matches
  - Calculate match percentage
        ↓
Return Results with:
  - Matched Keywords
  - Missing Keywords
  - Match Percentage
        ↓
Frontend Displays Results
```

## Component Details

### Frontend Components

**AuthForm.tsx**
- Email and password input fields
- Toggle between sign up and sign in
- Form validation
- Integration with Supabase Auth

**FileUpload.tsx**
- Drag and drop file upload
- File type and size validation
- Visual feedback during upload

**MatchResult.tsx**
- Progress bar visualization
- Matched/missing skills display
- Color-coded results (green for matched, red for missing)

### Backend Routes

**Authentication Routes**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

**Resume Routes**
- `POST /api/resume/parse` - Parse resume (text or file)

**Matching Routes**
- `POST /api/match/job-description` - Match resume with job
- `POST /api/match/keywords` - Match resume with keywords
- `POST /api/match/extract-job-keywords` - Extract keywords from job description

## NLP Processing Pipeline

```
Raw Resume Text
        ↓
Text Cleaning (remove extra whitespace)
        ↓
Tokenization (split into words)
        ↓
Stop Word Removal (filter common words)
        ↓
Lemmatization (convert to base form)
        ↓
Stemming (optional, reduce to root)
        ↓
Feature Extraction (TF-IDF)
        ↓
Similarity Calculation (Cosine Similarity)
```

## Database Schema

### Users Table
```
id (UUID)
email (TEXT UNIQUE)
created_at (TIMESTAMP)
```

### Resumes Table
```
id (UUID)
user_id (UUID FK)
filename (TEXT)
content (TEXT)
parsed_data (JSONB)
created_at (TIMESTAMP)
```

### Job Descriptions Table
```
id (UUID)
user_id (UUID FK)
title (TEXT)
content (TEXT)
extracted_keywords (JSONB)
created_at (TIMESTAMP)
```

## Deployment Architecture

### Frontend (Vercel)
- Auto-deployed on git push
- Built on Vercel servers
- Served from CDN
- Environment variables configured in Vercel dashboard

### Backend (Render)
- Python Flask application
- Auto-deployed on git push
- Runs as a web service
- Environment variables in Render dashboard
- Communicates with Supabase for data persistence

### Database (Supabase)
- PostgreSQL database
- Real-time capabilities
- Authentication service
- REST API
- Row-level security

## Security Architecture

```
┌─────────────────────────────────────────────┐
│         Client (Browser)                     │
│  Stores: JWT Token, Session Info            │
└────────────┬────────────────────────────────┘
             │
             │ HTTPS only
             │ JWT in Authorization Header
             ↓
┌─────────────────────────────────────────────┐
│         API Server (Flask)                   │
│  Validates JWT Token                         │
│  Enforces CORS                               │
│  Rate Limiting                               │
│  Input Validation                            │
└────────────┬────────────────────────────────┘
             │
             │ Secure Connection
             ↓
┌─────────────────────────────────────────────┐
│     Supabase (PostgreSQL)                   │
│  Row-Level Security (RLS)                   │
│  Encrypted Passwords (bcrypt)               │
│  User Isolation                             │
└─────────────────────────────────────────────┘
```

## Performance Considerations

1. **Frontend Optimization**
   - Code splitting with Next.js
   - Image optimization
   - Lazy loading of components

2. **Backend Optimization**
   - Caching of NLTK models
   - Efficient TF-IDF vectorization
   - Optimized regex patterns

3. **Database Optimization**
   - Proper indexing on frequently queried columns
   - Connection pooling
   - Query optimization

## Scalability Recommendations

1. Add Redis cache for frequently parsed resumes
2. Implement job queues (Celery) for heavy processing
3. Add API rate limiting
4. Implement pagination for large result sets
5. Add monitoring and logging (Sentry, LogRocket)

---

This architecture provides a scalable, secure, and efficient system for resume parsing and job matching.
