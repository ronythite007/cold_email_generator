import os
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from langchain_core.exceptions import OutputParserException
from dotenv import load_dotenv

load_dotenv()

class Chain:
    def __init__(self):
        self.llm = ChatGroq(
            temperature=0,
            groq_api_key=os.getenv("GROQ_API_KEY"),
            model_name="openai/gpt-oss-20b"  
        )

    def extract_jobs(self, cleaned_text):
        prompt_extract = PromptTemplate.from_template(
            """
            ### SCRAPED TEXT FROM WEBSITE:
            {page_data}
            ### INSTRUCTION:
            The scraped text is from the career's page of a website.
            Your job is to extract the job postings and return them in JSON format containing the following keys: `role`, `experience`, `skills` and `description`.
            Only return the valid JSON.
            ### VALID JSON (NO PREAMBLE):
            """
        )
        chain_extract = prompt_extract | self.llm
        res = chain_extract.invoke(input={"page_data": cleaned_text})
        
        try:
            json_parser = JsonOutputParser()
            json_res = json_parser.parse(res.content)
            
            # Process the JSON result
            if isinstance(json_res, list):
                json_res = json_res[0]  # Take the first job if multiple are returned
            
            # Ensure we have a valid job object
            if not isinstance(json_res, dict):
                raise OutputParserException("Invalid job data format")
                
            # Return as a list for consistency with the API
            return [json_res]
            
        except OutputParserException as e:
            raise OutputParserException(f"Unable to parse jobs: {str(e)}")
        except Exception as e:
            raise Exception(f"Error processing job data: {str(e)}")

    def write_mail(self, job, links, company_info, tone="professional"):
        # Dynamic prompt based on company info
        company_name = company_info.get('name', 'our company')
        company_description = company_info.get('description', 'a leading service provider')
        services = ', '.join(company_info.get('services', []))
        
        tone_instructions = {
            'professional': 'Write in a professional, formal tone.',
            'friendly': 'Write in a friendly, approachable tone.',
            'concise': 'Write in a concise, direct tone. Keep it brief.'
        }
        
        prompt_email = PromptTemplate.from_template(
            """
            ### JOB DESCRIPTION:
            {job_description}

            ### COMPANY INFORMATION:
            Company Name: {company_name}
            Description: {company_description}
            Services: {services}

            ### INSTRUCTION:
            You are a business development executive at {company_name}. {company_description}
            
            Your job is to write a cold email to the client regarding the job mentioned above describing the capability of {company_name} 
            in fulfilling their needs.
            
            {tone_instruction}
            
            Also add the most relevant ones from the following links to showcase the company's portfolio: {link_list}
            
            Structure the email with:
            1. Professional greeting
            2. Brief introduction mentioning the specific job role
            3. How your company's expertise aligns with their needs
            4. Relevant portfolio examples
            5. Clear call-to-action
            6. Professional closing
            
            Do not provide a preamble.
            ### EMAIL (NO PREAMBLE):
            """
        )
        chain_email = prompt_email | self.llm
        res = chain_email.invoke({
            "job_description": str(job), 
            "link_list": links,
            "company_name": company_name,
            "company_description": company_description,
            "services": services,
            "tone_instruction": tone_instructions.get(tone, tone_instructions['professional'])
        })
        return res.content