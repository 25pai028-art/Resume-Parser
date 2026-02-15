import PyPDF2
from typing import Optional
import io

class PDFHandler:
    @staticmethod
    def extract_text_from_pdf(pdf_file) -> Optional[str]:
        """
        Extract text from PDF file
        
        Args:
            pdf_file: File object or file path
            
        Returns:
            Extracted text or None if extraction fails
        """
        try:
            # Handle both file objects and file paths
            if isinstance(pdf_file, str):
                with open(pdf_file, 'rb') as file:
                    reader = PyPDF2.PdfReader(file)
                    text = ''
                    for page in reader.pages:
                        text += page.extract_text()
                    return text
            else:
                # Handle file objects from upload
                reader = PyPDF2.PdfReader(pdf_file)
                text = ''
                for page in reader.pages:
                    text += page.extract_text()
                return text
        except Exception as e:
            print(f"Error extracting PDF text: {str(e)}")
            return None
    
    @staticmethod
    def is_pdf(filename: str) -> bool:
        """Check if file is PDF"""
        return filename.lower().endswith('.pdf')
