"""
AI PDF Summarizer - Backend
----------------------------
A FastAPI backend that accepts a PDF upload, extracts its text,
and  generate a summary.
"""
import os
import io

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise RuntimeError("GEMINI_API_KEY is not set in the .env file.")

genai.configure(api_key=API_KEY)
model = genai.GenerativeModel("gemini-3-flash-preview")

app = FastAPI(title="AI PDF Summarizer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MAX_CHARS_FOR_MODEL = 100000


def extract_text_from_pdf(file_bytes: bytes) -> str:
    reader = PdfReader(io.BytesIO(file_bytes))

    if reader.is_encrypted:
        raise HTTPException(
            status_code=400,
            detail="Encrypted PDFs are not supported."
        )

    text = ""

    for page in reader.pages:
        text += (page.extract_text() or "") + "\n"

    text = text.strip()

    if not text:
        raise HTTPException(
            status_code=400,
            detail="No text found in the PDF."
        )

    return text


def summarize_text(text: str) -> str:
    prompt = f"""
Summarize the following document.

Provide:
1. A short overview (2-3 sentences)
2. Key points as bullet points
3. Important conclusions or action items

Document:

{text[:MAX_CHARS_FOR_MODEL]}
"""

    try:
        response = model.generate_content(prompt)
        return response.text

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Gemini Error: {e}"
        )


@app.get("/")
def home():
    return {
        "status": "ok",
        "message": "AI PDF Summarizer backend is running."
    }


@app.post("/summarize")
async def summarize_pdf(file: UploadFile = File(...)):
    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Please upload a PDF."
        )

    pdf_bytes = await file.read()

    text = extract_text_from_pdf(pdf_bytes)

    summary = summarize_text(text)

    return {
        "filename": file.filename,
        "character_count": len(text),
        "summary": summary
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
