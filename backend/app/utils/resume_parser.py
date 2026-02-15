import re
from typing import Dict, List, Set, Tuple
from .nlp_processor import NLPProcessor
import math

class ResumeParser:
    def __init__(self):
        self.nlp = NLPProcessor()
        self.skill_keywords = self._load_skill_keywords()
        self.experience_keywords = ['experience', 'years', 'worked', 'responsible', 'managed', 'led', 'developed', 'implemented', 'designed']
        self.role_patterns = [
            r'\b(?:Senior|Junior|Lead)?\s*(?:Software\s*)?Engineer',
            r'\bData\s*(?:Scientist|Analyst)',
            r'\bProduct\s*Manager',
            r'\bProject\s*Manager',
            r'\bFull\s*Stack\s*Developer',
            r'\bFrontend\s*Developer',
            r'\bBackend\s*Developer',
            r'\bDevOps\s*Engineer',
            r'\bQA\s*(?:Engineer|Tester)',
        ]
        
    def _load_skill_keywords(self) -> Set[str]:
        """Load common technical skills"""
        return {
            # Programming Languages
            'python', 'java', 'javascript', 'typescript', 'csharp', 'c++', 'php', 'ruby', 'go', 'rust',
            # Frameworks
            'react', 'angular', 'vue', 'django', 'flask', 'spring', 'nodejs', 'express', 'fastapi',
            # Databases
            'sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'cassandra',
            # Cloud
            'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'heroku',
            # Other skills
            'git', 'linux', 'windows', 'macos', 'machine learning', 'nlp', 'api', 'rest',
            'graphql', 'html', 'css', 'json', 'xml', 'agile', 'scrum', 'jira', 'jenkins'
        }
    
    def extract_contact_info(self, text: str) -> Dict[str, str]:
        """Extract contact information from resume"""
        contact = {}
        
        # Email
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        email_match = re.search(email_pattern, text)
        if email_match:
            contact['email'] = email_match.group()
        
        # Phone
        phone_pattern = r'\b(?:\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})\b'
        phone_match = re.search(phone_pattern, text)
        if phone_match:
            contact['phone'] = phone_match.group()
        
        # LinkedIn
        linkedin_pattern = r'linkedin\.com/in/[^\s]+'
        linkedin_match = re.search(linkedin_pattern, text, re.IGNORECASE)
        if linkedin_match:
            contact['linkedin'] = linkedin_match.group()
        
        return contact
    
    def extract_skills(self, text: str) -> List[str]:
        """Extract skills from resume"""
        text_lower = text.lower()
        found_skills = []
        
        for skill in self.skill_keywords:
            if skill in text_lower:
                found_skills.append(skill)
        
        return list(set(found_skills))
    
    def extract_experience(self, text: str) -> Dict[str, any]:
        """Extract experience information"""
        experience = {
            'years_mentioned': [],
            'keywords_found': []
        }
        
        # Find years of experience
        year_pattern = r'(\d+)\+?\s*years?'
        year_matches = re.findall(year_pattern, text, re.IGNORECASE)
        if year_matches:
            experience['years_mentioned'] = [int(y) for y in year_matches]
        
        # Find experience keywords
        tokens = self.nlp.process_text(text)
        for keyword in self.experience_keywords:
            if keyword in tokens or keyword in text.lower():
                experience['keywords_found'].append(keyword)
        
        return experience
    
    def extract_roles(self, text: str) -> List[str]:
        """Extract job roles from resume"""
        roles = []
        for pattern in self.role_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            roles.extend(matches)
        
        return list(set(roles))
    
    def parse_resume(self, text: str) -> Dict:
        """Complete resume parsing"""
        return {
            'contact_info': self.extract_contact_info(text),
            'skills': self.extract_skills(text),
            'experience': self.extract_experience(text),
            'roles': self.extract_roles(text),
            'raw_text': text[:500]  # First 500 chars
        }


class ResumeJobMatcher:
    def __init__(self):
        self.nlp = NLPProcessor()
    
    def calculate_similarity(self, resume_text: str, job_description: str) -> float:
        """Calculate similarity between resume and job description using word overlap"""
        try:
            # Process both texts
            resume_words = set(self.nlp.process_text(resume_text))
            job_words = set(self.nlp.process_text(job_description))
            
            if not resume_words or not job_words:
                return 0.0
            
            # Calculate Jaccard similarity
            intersection = resume_words.intersection(job_words)
            union = resume_words.union(job_words)
            
            if not union:
                return 0.0
            
            similarity = len(intersection) / len(union)
            return float(similarity)
        except:
            return 0.0
    
    def extract_keywords_from_job(self, job_description: str) -> Dict[str, List[str]]:
        """Extract required skills, roles, and experience from job description"""
        parser = ResumeParser()
        
        text_lower = job_description.lower()
        
        # Extract skills mentioned in job description
        skills = []
        for skill in parser.skill_keywords:
            if skill in text_lower:
                skills.append(skill)
        
        # Extract roles
        roles = parser.extract_roles(job_description)
        
        # Extract experience requirements
        experience = parser.extract_experience(job_description)
        
        return {
            'required_skills': list(set(skills)),
            'roles': roles,
            'experience_requirements': experience
        }
    
    def match_resume_to_job(self, resume_text: str, job_description: str) -> Dict:
        """Match resume against job description"""
        parser = ResumeParser()
        
        # Parse resume
        resume_data = parser.parse_resume(resume_text)
        
        # Extract job requirements
        job_requirements = self.extract_keywords_from_job(job_description)
        
        # Calculate similarity score
        similarity_score = self.calculate_similarity(resume_text, job_description)
        
        # Find matching skills
        resume_skills = set(resume_data['skills'])
        required_skills = set(job_requirements['required_skills'])
        matched_skills = resume_skills.intersection(required_skills)
        missing_skills = required_skills - resume_skills
        
        # Calculate match percentage
        if required_skills:
            match_percentage = (len(matched_skills) / len(required_skills)) * 100
        else:
            match_percentage = 0
        
        return {
            'similarity_score': round(similarity_score, 3),
            'match_percentage': round(match_percentage, 2),
            'matched_skills': list(matched_skills),
            'missing_skills': list(missing_skills),
            'resume_data': resume_data,
            'job_requirements': job_requirements
        }
    
    def match_resume_to_keywords(self, resume_text: str, keywords: List[str]) -> Dict:
        """Match resume against provided keywords"""
        resume_lower = resume_text.lower()
        matched_keywords = []
        missing_keywords = []
        
        for keyword in keywords:
            if keyword.lower() in resume_lower:
                matched_keywords.append(keyword)
            else:
                missing_keywords.append(keyword)
        
        match_percentage = (len(matched_keywords) / len(keywords)) * 100 if keywords else 0
        
        return {
            'matched_keywords': matched_keywords,
            'missing_keywords': missing_keywords,
            'match_percentage': round(match_percentage, 2),
            'total_keywords': len(keywords)
        }
