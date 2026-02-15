# Deployment Guide

## Prerequisites
- GitHub account with repository
- Vercel account
- Render account
- Supabase account

## Step 1: Prepare Repository

### Backend Gitignore
Create or update `.gitignore` in backend:
```
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg
venv/
.env
.DS_Store
```

### Frontend Gitignore
Already configured - includes `.next`, `node_modules`, `.env.local`

## Step 2: Deploy Backend to Render

### Create Render Service

1. Go to [render.com](https://render.com)
2. Sign in with GitHub account
3. Click "New +" → "Web Service"
4. Connect GitHub repository
5. Select the repository

### Configure Web Service

1. **Name**: `resume-parser-backend`
2. **Environment**: Python 3.10
3. **Build Command**: `pip install -r requirements.txt`
4. **Start Command**: `gunicorn app:app`
5. **Plan**: Free or Starter

### Set Environment Variables

In Render dashboard, add:
```
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_api_key
SECRET_KEY=generate_a_random_string
FLASK_ENV=production
```

### Deploy

1. Click "Deploy Web Service"
2. Wait for build and deployment to complete
3. Note the service URL (e.g., `https://resume-parser-backend.onrender.com`)

### Update Requirements for Production

Add `gunicorn` to requirements.txt:
```
gunicorn==21.2.0
```

## Step 3: Deploy Frontend to Vercel

### Create Vercel Project

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub account
3. Click "Add New..." → "Project"
4. Import GitHub repository
5. Select `frontend` as root directory

### Configure Project

1. **Framework Preset**: Next.js
2. **Build Command**: `npm run build`
3. **Output Directory**: `.next`

### Set Environment Variables

In Vercel project settings, add:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=https://resume-parser-backend.onrender.com
```

### Deploy

1. Click "Deploy"
2. Wait for deployment to complete
3. Note the deployment URL (e.g., `https://resume-parser.vercel.app`)

## Step 4: Configure Supabase

### Create Tables

Connect to your Supabase database and run:

```sql
-- Users table (auto-created by Supabase Auth)

-- Resumes table
CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  content TEXT NOT NULL,
  parsed_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Job Descriptions table
CREATE TABLE job_descriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  extracted_keywords JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Match Results table
CREATE TABLE match_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  resume_id UUID REFERENCES resumes(id),
  job_id UUID REFERENCES job_descriptions(id),
  similarity_score FLOAT,
  match_percentage FLOAT,
  matched_skills TEXT[],
  missing_skills TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_descriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_results ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can see their own resumes" ON resumes
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own resumes" ON resumes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can see their own jobs" ON job_descriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own jobs" ON job_descriptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can see their own matches" ON match_results
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own matches" ON match_results
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### Get API Keys

1. Go to Supabase project settings
2. Copy **Project URL** and **Anon Key**
3. Add to both Vercel and Render environment variables

## Step 5: Update CORS Settings (Backend)

Update the `create_app()` function in `app/__init__.py`:

```python
CORS(app, resources={
    r"/api/*": {
        "origins": [
            "http://localhost:3000",
            "https://resume-parser.vercel.app"  # Update with your Vercel URL
        ]
    }
})
```

## Step 6: Test Deployment

### Test Backend Health
```bash
curl https://resume-parser-backend.onrender.com/health
```

### Test Frontend
1. Visit your Vercel deployment URL
2. Test sign up / sign in
3. Test resume upload
4. Test job matching

## Step 7: Custom Domain (Optional)

### Vercel Custom Domain
1. Go to project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records

### Render Custom Domain
1. Go to service settings
2. Click "Custom Domain"
3. Add your custom domain
4. Update DNS records

## Step 8: Monitoring and Logging

### Render Monitoring
1. Check logs in Render dashboard
2. View deployment history
3. Monitor resource usage

### Vercel Analytics
1. Enable Analytics in project settings
2. Check deployment logs
3. Monitor performance

### Supabase Monitoring
1. Check database logs
2. Monitor Auth events
3. Review API usage

## Troubleshooting

### Backend Not Responding
1. Check Render logs for errors
2. Verify environment variables are set
3. Check NLTK data is downloaded
4. Verify CORS configuration

### Frontend Deployment Failed
1. Check build logs in Vercel
2. Verify all environment variables
3. Check for TypeScript errors
4. Review package.json

### Supabase Connection Issues
1. Verify connection string
2. Check firewall rules
3. Verify RLS policies
4. Check API key permissions

### CORS Errors
1. Update CORS origins in backend
2. Verify frontend URL in CORS config
3. Check request headers
4. Use proper content type

## Production Checklist

- [ ] Environment variables configured in both services
- [ ] CORS origins updated for production URLs
- [ ] Database tables created and RLS policies enabled
- [ ] Supabase API keys added to frontend and backend
- [ ] DNS records updated for custom domains
- [ ] SSL/TLS certificates configured
- [ ] Backup strategy implemented
- [ ] Error logging configured
- [ ] Performance monitoring enabled
- [ ] Security audit completed

## Post-Deployment

1. **Test All Features**
   - User registration and login
   - Resume upload and parsing
   - Job description matching
   - Keyword matching

2. **Monitor Performance**
   - Check API response times
   - Monitor error rates
   - Review database queries

3. **Set Up Alerts**
   - Configure Render alerts for errors
   - Set up Vercel performance alerts
   - Enable Supabase notifications

4. **Regular Maintenance**
   - Update dependencies regularly
   - Review and optimize queries
   - Monitor database size
   - Check API usage

---

For more help, refer to the official documentation:
- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
