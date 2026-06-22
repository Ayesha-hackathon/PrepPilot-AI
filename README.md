# PrepPilot AI

## Overview
PrepPilot AI is an AI-powered exam preparation assistant that transforms study materials into structured learning resources.

## Features
- PDF Upload
- AI Summary Generation
- AI MCQ Generation
- AI Flashcards
- AI Exam Questions

## Technology Stack
Frontend:
- React
- TypeScript
- Vite

Backend:
- FastAPI
- Python

AI:
- Google Gemini API

## Workflow
PDF Upload
→ Text Extraction
→ Gemini AI Processing
→ Study Pack Generation
→ Summary + MCQs + Flashcards + Exam Questions

## Installation

Backend:

pip install -r requirements.txt

python -m uvicorn main:app --reload

Frontend:

npm install

npm run dev

## Future Enhancements
- User Authentication
- Study History
- Personalized Learning
- Cloud Deployment