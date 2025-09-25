import re
import requests
from bs4 import BeautifulSoup

def clean_text(text):
    # Remove HTML tags
    text = re.sub(r'<[^>]*?>', '', text)
    # Remove URLs
    text = re.sub(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', '', text)
    # Remove special characters
    text = re.sub(r'[^a-zA-Z0-9 ]', '', text)
    # Replace multiple spaces with a single space
    text = re.sub(r'\s{2,}', ' ', text)
    # Trim leading and trailing whitespace
    text = text.strip()
    # Remove extra whitespace
    text = ' '.join(text.split())
    return text

def scrape_website(url):
    """Scrape website content using LangChain's WebBaseLoader with enhanced headers"""
    try:
        from langchain_community.document_loaders import WebBaseLoader
        
    
        # Create loader with custom headers
        loader = WebBaseLoader(
            web_paths=[url]
        )
        
        # Load and get the first document's content
        page_data = loader.load().pop().page_content
        
        if not page_data.strip():
            raise Exception("No content found after loading")
            
        return clean_text(page_data)
        
    except Exception as e:
        raise Exception(f"Failed to scrape website: {str(e)}")