from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import os
from dotenv import load_dotenv

from chains import Chain
from portfolio import Portfolio
from utils import clean_text, scrape_website

load_dotenv()

app = FastAPI(title="Cold Mail Generator API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize components
chain = Chain()
portfolio = Portfolio()

class JobExtractionRequest(BaseModel):
    url: str

class EmailGenerationRequest(BaseModel):
    jobs: List[Dict[str, Any]]
    company_info: Dict[str, Any]
    settings: Dict[str, Any]

class JobExtractionResponse(BaseModel):
    jobs: List[Dict[str, Any]]
    success: bool
    message: str

class EmailGenerationResponse(BaseModel):
    emails: List[Dict[str, Any]]
    success: bool
    message: str

@app.get("/")
async def root():
    return {"message": "Cold Mail Generator API is running"}

@app.post("/api/extract-jobs", response_model=JobExtractionResponse)
async def extract_jobs(request: JobExtractionRequest):
    try:
        # Check if GROQ_API_KEY is available
        if not os.getenv("GROQ_API_KEY"):
            raise HTTPException(status_code=500, detail="GROQ_API_KEY not configured")
        
        # Scrape the website
        scraped_text = scrape_website(request.url)
        
        if not scraped_text.strip():
            raise HTTPException(status_code=400, detail="No content found on the provided URL")
        
        # Extract jobs using AI
        jobs = chain.extract_jobs(scraped_text)
        
        # Transform to match frontend format
        formatted_jobs = []
        for i, job in enumerate(jobs):
            formatted_job = {
                "id": str(i + 1),
                "title": job.get("role", "Unknown Role"),
                "description": job.get("description", "No description available"),
                "requirements": job.get("skills", []) if isinstance(job.get("skills"), list) else [job.get("skills", "")],
                "location": "Remote", # Default since not extracted
                "department": "Engineering", # Default since not extracted
                "type": "full-time", # Default since not extracted
                "experience": job.get("experience", "Not specified")
            }
            formatted_jobs.append(formatted_job)
        
        return JobExtractionResponse(
            jobs=formatted_jobs,
            success=True,
            message=f"Successfully extracted {len(formatted_jobs)} job listings"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-emails", response_model=EmailGenerationResponse)
async def generate_emails(request: EmailGenerationRequest):
    try:
        # Check if GROQ_API_KEY is available
        if not os.getenv("GROQ_API_KEY"):
            raise HTTPException(status_code=500, detail="GROQ_API_KEY not configured")
        
        # Load portfolio
        portfolio.load_portfolio()
        
        generated_emails = []
        
        for job in request.jobs:
            # Get relevant portfolio links
            skills = job.get("requirements", [])
            if isinstance(skills, str):
                skills = [skills]
            
            links = portfolio.query_links(skills)
            
            # Generate email
            email_content = chain.write_mail(
                job, 
                links, 
                request.company_info,
                request.settings.get("tone", "professional")
            )
            
            # Generate subject line
            company_name = request.company_info.get("name", "Our Company")
            job_title = job.get("title", "Position")
            
            subject_templates = {
                "professional": f"Partnership Opportunity - {job_title} Role",
                "friendly": f"Quick chat about your {job_title} opening?",
                "concise": f"Re: {job_title} - {company_name}"
            }
            
            subject = subject_templates.get(
                request.settings.get("tone", "professional"),
                subject_templates["professional"]
            )
            
            email_data = {
                "id": f"email-{job['id']}",
                "jobId": job["id"],
                "jobTitle": job["title"],
                "subject": subject,
                "content": email_content,
                "tone": request.settings.get("tone", "professional"),
                "relevantPortfolio": [{"title": f"Portfolio Item {i+1}"} for i in range(len(links))],
                "recipientCompany": "Target Company"
            }
            
            generated_emails.append(email_data)
        
        return EmailGenerationResponse(
            emails=generated_emails,
            success=True,
            message=f"Successfully generated {len(generated_emails)} emails"
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "groq_api_configured": bool(os.getenv("GROQ_API_KEY")),
        "portfolio_loaded": portfolio.collection.count() > 0
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)