# AI PDF Summarizer

A full-stack web app that lets you upload a PDF and get an instant AI-generated summary.

- **Frontend:** HTML, CSS, JavaScript (vanilla)
- **Backend:** Python, FastAPI
- **AI:** Anthropic Claude API
- **PDF parsing:** pypdf

## Features
- Drag-and-drop or click-to-upload PDF interface
- Text extraction from PDF documents
- AI-generated summary: overview, key points, and conclusions
- Simple REST API (`/summarize`) that can be reused by other clients

## Project Structure
```
ai-pdf-summarizer/
├── backend/
│   ├── main.py            # FastAPI app: PDF extraction + Claude summarization
│   ├── requirements.txt   # Python dependencies
│   └── .env.example       # Template for your API key
├── frontend/
│   ├── index.html         # UI markup
│   ├── style.css          # Styling
│   └── script.js          # Upload logic + API calls
└── README.md
```

## Setup & Run Locally (VS Code)

### 1. Clone / open the project
Open the `ai-pdf-summarizer` folder in VS Code.

### 2. Backend setup
```bash
cd backend
python -m venv venv

# Activate the virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

Get an API key from [console.anthropic.com](https://console.anthropic.com), then:
```bash
cp .env.example .env
# Open .env and paste your key:
# ANTHROPIC_API_KEY=sk-ant-xxxxxxxx
```

Run the backend:
```bash
uvicorn main:app --reload
```
The API will be live at `http://localhost:8000`.

### 3. Frontend setup
No build step needed. Just open `frontend/index.html` in your browser
(or use the VS Code "Live Server" extension for auto-reload).

Make sure `API_URL` in `script.js` matches your backend address (default: `http://localhost:8000/summarize`).

### 4. Try it out
Open the frontend page, upload a PDF, and click **Summarize**.

## Deploying (optional next step)
- **Backend:** Render, Railway, or Fly.io (all have free tiers for FastAPI apps)
- **Frontend:** GitHub Pages, Vercel, or Netlify (static hosting)

## Pushing to GitHub
```bash
cd ai-pdf-summarizer
git init
git add .
git commit -m "Initial commit: AI PDF Summarizer"
git branch -M main
git remote add origin https://github.com/<your-username>/ai-pdf-summarizer.git
git push -u origin main
```
> Your `.env` file is excluded via `.gitignore` so your API key is never uploaded.

## Sharing on LinkedIn
When you post about it, it's worth being upfront that you built it with AI assistance (e.g. Claude) —
that's completely normal and often seen positively, since it shows you know how to use modern tools
effectively. What matters most is that you understand how it works and can explain/extend it yourself.

Example post angle:
> 🚀 Built an AI PDF Summarizer — upload any PDF and get an instant AI-generated summary.
> Stack: FastAPI backend + vanilla JS frontend + Claude API for the summarization.
> Learned a lot about PDF text extraction, REST API design, and working with LLM APIs.
> Code: [GitHub link]

## Ideas to Extend This Project
- Support multiple file uploads / batch summarization
- Add a "chat with your PDF" Q&A feature
- Store summary history in a database (SQLite/Postgres)
- Add authentication so users can save their documents
- Export summaries as PDF or Markdown
