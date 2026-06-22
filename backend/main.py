from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import fitz
import os

import google.generativeai as genai
from dotenv import load_dotenv

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"

load_dotenv()

import os

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

@app.get("/")
def home():
    return {"message": "PrepPilot AI Backend Running"}

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    text = ""

    pdf = fitz.open(file_path)

    for page in pdf:
        text += page.get_text()

    pdf.close()

    return {
        "filename": file.filename,
        "characters": len(text),
        "preview": text[:1000]
    }

@app.post("/generate-summary")
async def generate_summary(file: UploadFile = File(...)):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    text = ""

    pdf = fitz.open(file_path)

    for page in pdf:
        text += page.get_text()

    pdf.close()

    model = genai.GenerativeModel(
        "gemini-2.5-flash"
    )

    prompt = f"""
    Summarize this study material.

    Give:

    1. Key Concepts
    2. Important Points
    3. Exam Notes

    Content:

    {text[:15000]}
    """

    response = model.generate_content(
        prompt
    )

    return {
        "summary": response.text
    }

@app.post("/generate-mcqs")
async def generate_mcqs(file: UploadFile = File(...)):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    text = ""

    pdf = fitz.open(file_path)

    for page in pdf:
        text += page.get_text()

    pdf.close()

    model = genai.GenerativeModel(
        "gemini-2.5-flash"
    )

    prompt = f"""
    Generate 10 multiple choice questions.

    Format:

    Q1:
    A)
    B)
    C)
    D)

    Correct Answer:

    Study Material:

    {text[:15000]}
    """

    response = model.generate_content(
        prompt
    )

    return {
        "mcqs": response.text
    }

@app.post("/generate-flashcards")
async def generate_flashcards(file: UploadFile = File(...)):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    text = ""

    pdf = fitz.open(file_path)

    for page in pdf:
        text += page.get_text()

    pdf.close()

    model = genai.GenerativeModel(
        "gemini-2.5-flash"
    )

    prompt = f"""
    Generate 15 flashcards.

    Format:

    Question:
    Answer:

    Study Material:

    {text[:15000]}
    """

    response = model.generate_content(prompt)

    return {
        "flashcards": response.text
    }

@app.post("/generate-study-pack")
async def generate_study_pack(file: UploadFile = File(...)):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    text = ""

    pdf = fitz.open(file_path)

    for page in pdf:
        text += page.get_text()

    pdf.close()

    model = genai.GenerativeModel(
        "gemini-2.5-flash"
    )

    prompt = f"""
Generate a complete study pack.

Return in exactly this format:

===SUMMARY===
<summary>

===MCQS===
<10 MCQs with answers>

===FLASHCARDS===
<15 flashcards>

===EXAM QUESTIONS===
<10 important exam questions>

Study Material:

{text[:15000]}
"""

    response = model.generate_content(prompt)

    return {
        "study_pack": response.text
    }