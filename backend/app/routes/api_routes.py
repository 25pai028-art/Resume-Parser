from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os
from app.utils.resume_parser import ResumeParser, ResumeJobMatcher
from app.utils.pdf_handler import PDFHandler

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')
resume_bp = Blueprint('resume', __name__, url_prefix='/api/resume')
match_bp = Blueprint('match', __name__, url_prefix='/api/match')

# Dummy authentication (replace with Supabase)
USERS = {}

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({'error': 'Email and password required'}), 400
    
    if email in USERS:
        return jsonify({'error': 'User already exists'}), 400
    
    USERS[email] = {'password': password, 'resumes': []}
    return jsonify({'message': 'User registered successfully', 'email': email}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    """Login user"""
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    if email not in USERS or USERS[email]['password'] != password:
        return jsonify({'error': 'Invalid credentials'}), 401
    
    return jsonify({'message': 'Login successful', 'email': email, 'token': f'token_{email}'}), 200

@resume_bp.route('/parse', methods=['POST'])
def parse_resume():
    """Parse resume text or PDF"""
    try:
        resume_text = None
        
        # Handle JSON text input
        if request.json and 'text' in request.json:
            resume_text = request.json['text']
        
        # Handle file upload
        elif 'file' in request.files:
            file = request.files['file']
            if file.filename == '':
                return jsonify({'error': 'No file selected'}), 400
            
            if PDFHandler.is_pdf(file.filename):
                resume_text = PDFHandler.extract_text_from_pdf(file)
            else:
                resume_text = file.read().decode('utf-8')
        
        else:
            return jsonify({'error': 'No resume text or file provided'}), 400
        
        if not resume_text:
            return jsonify({'error': 'Could not extract text from file'}), 400
        
        # Parse resume
        parser = ResumeParser()
        parsed_data = parser.parse_resume(resume_text)
        
        return jsonify({
            'success': True,
            'data': parsed_data
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@match_bp.route('/job-description', methods=['POST'])
def match_with_job():
    """Match resume with job description"""
    try:
        data = request.json
        resume_text = data.get('resume_text')
        job_description = data.get('job_description')
        
        if not resume_text or not job_description:
            return jsonify({'error': 'Resume text and job description required'}), 400
        
        matcher = ResumeJobMatcher()
        result = matcher.match_resume_to_job(resume_text, job_description)
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@match_bp.route('/keywords', methods=['POST'])
def match_with_keywords():
    """Match resume with keywords"""
    try:
        data = request.json
        resume_text = data.get('resume_text')
        keywords = data.get('keywords', [])
        
        if not resume_text or not keywords:
            return jsonify({'error': 'Resume text and keywords required'}), 400
        
        matcher = ResumeJobMatcher()
        result = matcher.match_resume_to_keywords(resume_text, keywords)
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@match_bp.route('/extract-job-keywords', methods=['POST'])
def extract_job_keywords():
    """Extract keywords from job description"""
    try:
        data = request.json
        job_description = data.get('job_description')
        
        if not job_description:
            return jsonify({'error': 'Job description required'}), 400
        
        matcher = ResumeJobMatcher()
        keywords = matcher.extract_keywords_from_job(job_description)
        
        return jsonify({
            'success': True,
            'data': keywords
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
