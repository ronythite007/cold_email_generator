# 📧 Cold Mail Generator

An **AI-powered automation tool** that helps service-based companies generate **personalized cold emails** for potential clients.  
By analyzing job postings from a company’s careers page, the system retrieves relevant portfolio work from a **vector database** and uses a **RAG (Retrieval-Augmented Generation) pipeline** with **Groq LLM + LangChain + FastAI** to craft tailored outreach emails.  

---

## 🚀 Features

- 🔍 **Job Listings Extraction** – Extract job postings (titles, descriptions, requirements) directly from careers pages using **WebBaseLoader**.  
- 📂 **Portfolio Knowledge Base** – Store past projects and case studies in a **vector database** for semantic search.  
- 🧠 **RAG Pipeline** – Match job descriptions with relevant portfolio work using **embeddings + retrieval**.  
- ✉️ **Cold Email Generation** – Generate personalized emails highlighting **expertise, portfolio links, and a clear call-to-action**.  
- 🎨 **Customization** – Choose email tone (**Professional, Friendly, Concise**) and add company details.  
- 📑 **Multi-Job Support** – Generate emails for **multiple job postings** in a single run.  
- 📤 **Export Options** – Copy to clipboard, download as `.txt`, or export all emails as `.csv`.  
- ⚡ **Full-Stack Setup** – Backend in **FastAI + LangChain**, frontend in **React** for a smooth user experience.  

---

## ✨ See It in Action — Project Screenshots

Experience the Cold Mail Generator visually! Explore these snapshots to get a real feel for the user interface, email creation process, and workflow.  

Extracting Job Listings
<img width="1919" height="943" alt="image" src="https://github.com/user-attachments/assets/f200059c-527a-41dd-b43a-30608a1f10b6" />

Company Information
<img width="1570" height="944" alt="image" src="https://github.com/user-attachments/assets/32dab8e1-a643-43dc-92e6-297220f4343a" />

Generate Cold Emails
<img width="1919" height="946" alt="image" src="https://github.com/user-attachments/assets/55dfbbaa-b390-420f-9f9d-93f913548888" />

Generated Cold Email
<img width="1224" height="913" alt="image" src="https://github.com/user-attachments/assets/750088ac-75cc-4806-bcb2-253e017e9a92" />

---

## 📂 Project Structure

```
├── backend/                 # FastAPI backend
│   ├── main.py              # API entry point
│   ├── chains.py            # LangChain + LLM pipeline
│   ├── portfolio.py         # Portfolio management
│   ├── utils.py             # Scraping + helper functions
│   ├── requirements.txt     # Python dependencies
│   ├── resource/            # Portfolio data (CSV, etc.)
│   └── vectorstore/         # Vector DB (Chroma/FAISS)
│
├── src/                     # React + TypeScript frontend
│   ├── App.tsx              # Main component
│   ├── components/          # UI components (steps, status, etc.)
│   ├── services/            # API integration
│   ├── utils/               # Frontend utilities (scraper, email gen)
│   ├── data/                # Static data / mocks
│   └── types/               # TypeScript type definitions
│
├── index.html               # Frontend entry
├── package.json             # Frontend dependencies
├── vite.config.ts           # Vite config
├── tailwind.config.js       # Tailwind CSS config
└── tsconfig.json            # TypeScript config

```

## Technology Stack

### Backend
- FastAPI
- LangChain with Groq
- BeautifulSoup for web scraping
- ChromaDB for vector storage
- Python 3.11+

### Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

## Setup

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Create a `.env` file with:
   ```
   GROQ_API_KEY=your_groq_api_key
   ```

4. Run the server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend Setup
1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

---

## ⚡ How It Works

1. **Input Careers Page URL** – User provides a link to a company’s careers page.  
2. **Job Scraping** – WebBaseLoader extracts job details (role, description, requirements).  
3. **Portfolio Retrieval** – Embeddings + Vector DB fetch relevant past projects.  
4. **Cold Email Generation** – Groq LLM + LangChain + FastAI generate tailored emails.  
5. **Customization & Export** – User customizes tone and exports emails.  

---

## 🚀 Future Enhancements

- 📩 Direct email sending via Gmail/Outlook/SendGrid integration.  
- 🤝 CRM integration for tracking outreach.  
- 🌐 Multi-language support for global outreach.  
- 🔧 Advanced analytics dashboard for response tracking.  

---

## 👨‍💻 Author

Built with ❤️ by **Rohan Rajendra Thite**  
