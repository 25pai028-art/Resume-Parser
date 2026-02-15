import nltk
from nltk.tokenize import word_tokenize, sent_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer, PorterStemmer
from nltk.metrics.distance import edit_distance
import re
from typing import List, Set, Dict
import string

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

try:
    nltk.data.find('corpora/wordnet')
except LookupError:
    nltk.download('wordnet')

class NLPProcessor:
    def __init__(self):
        self.lemmatizer = WordNetLemmatizer()
        self.stemmer = PorterStemmer()
        self.stop_words = set(stopwords.words('english'))
        
    def tokenize_text(self, text: str) -> List[str]:
        """Tokenize text into words"""
        tokens = word_tokenize(text.lower())
        return tokens
    
    def remove_stopwords(self, tokens: List[str]) -> List[str]:
        """Remove stopwords from tokens"""
        return [token for token in tokens if token not in self.stop_words and token not in string.punctuation]
    
    def lemmatize(self, tokens: List[str]) -> List[str]:
        """Apply lemmatization to tokens"""
        return [self.lemmatizer.lemmatize(token) for token in tokens]
    
    def stem(self, tokens: List[str]) -> List[str]:
        """Apply stemming to tokens"""
        return [self.stemmer.stem(token) for token in tokens]
    
    def correct_spelling(self, word: str, vocabulary: Set[str], threshold: int = 2) -> str:
        """Correct spelling using Levenshtein distance"""
        if word in vocabulary:
            return word
        
        candidates = [v for v in vocabulary if edit_distance(word, v) <= threshold]
        if candidates:
            return min(candidates, key=lambda x: edit_distance(word, x))
        return word
    
    def process_text(self, text: str, remove_stops: bool = True, lemmatize: bool = True) -> List[str]:
        """Complete text processing pipeline"""
        # Convert to lowercase and tokenize
        tokens = self.tokenize_text(text)
        
        # Remove stopwords
        if remove_stops:
            tokens = self.remove_stopwords(tokens)
        
        # Lemmatize
        if lemmatize:
            tokens = self.lemmatize(tokens)
        
        return tokens
    
    def extract_sentences(self, text: str) -> List[str]:
        """Extract sentences from text"""
        return sent_tokenize(text)
    
    def clean_text(self, text: str) -> str:
        """Clean text by removing special characters and extra whitespace"""
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text)
        # Remove special characters but keep some like hyphens and apostrophes
        text = re.sub(r'[^\w\s\-\']', '', text)
        return text.strip()
