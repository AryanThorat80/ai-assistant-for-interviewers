from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from pdf_utils import extract_text_from_pdf
from rag import create_vectorstore, retrieve_relevant_text
from interview import (
    analyze_candidate,
    generate_interview_questions,
    generate_followup_questions
)


# =========================================================
# APP
# =========================================================

app = FastAPI(
    title="AI Assistant for Interviewers API"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# HOME
# =========================================================

@app.get("/")
def home():

    return {
        "status": "success",
        "message": "AI Assistant for Interviewers API is running"
    }


# =========================================================
# GENERATE INTERVIEW
# =========================================================

@app.post("/generate-interview")
async def generate_interview(
    resume: UploadFile = File(...),
    job_description: UploadFile = File(...)
):

    try:

        print("\n" + "=" * 60)
        print("GENERATING INTERVIEW")
        print("=" * 60)

        # -------------------------------------------------
        # Read files
        # -------------------------------------------------

        print("Reading resume...")
        resume_content = await resume.read()

        print("Reading job description...")
        jd_content = await job_description.read()

        # -------------------------------------------------
        # Extract PDF text
        # -------------------------------------------------

        print("Extracting resume text...")
        resume_text = extract_text_from_pdf(
            resume_content
        )

        print("Extracting JD text...")
        jd_text = extract_text_from_pdf(
            jd_content
        )

        print(
            f"Resume characters: {len(resume_text)}"
        )

        print(
            f"JD characters: {len(jd_text)}"
        )

        # -------------------------------------------------
        # Create vector store
        # -------------------------------------------------

        print("Creating vector store...")

        vectorstore = create_vectorstore(
            resume_text,
            "candidate_resume"
        )

        # -------------------------------------------------
        # Retrieve relevant resume information
        # -------------------------------------------------

        print("Retrieving relevant resume information...")

        results = retrieve_relevant_text(
            vectorstore,
            jd_text,
            k=8
        )

        context = "\n\n".join(
            document.page_content
            for document in results
        )

        print(
            f"Retrieved context length: {len(context)}"
        )

        # -------------------------------------------------
        # Candidate analysis
        # -------------------------------------------------

        print("Analyzing candidate...")

        candidate_analysis = analyze_candidate(
            context,
            jd_text
        )

        # -------------------------------------------------
        # Generate interview questions
        # -------------------------------------------------

        print("Generating interview questions...")

        questions = generate_interview_questions(
            context,
            jd_text
        )

        print(
            f"Generated {len(questions)} questions"
        )

        print("=" * 60)
        print("INTERVIEW GENERATION COMPLETE")
        print("=" * 60 + "\n")

        # -------------------------------------------------
        # Return response
        # -------------------------------------------------

        return {
            "success": True,

            "candidate_analysis": (
                candidate_analysis.model_dump()
            ),

            "questions": [
                question.model_dump()
                for question in questions
            ]
        }

    except Exception as e:

        print("\n" + "=" * 60)
        print("ERROR GENERATING INTERVIEW")
        print("=" * 60)

        print(str(e))

        print("=" * 60 + "\n")

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# =========================================================
# FOLLOW-UP REQUEST MODEL
# =========================================================

class FollowUpRequest(BaseModel):

    question: str
    expected_answer: str
    topic: str
    difficulty: str


# =========================================================
# GENERATE FOLLOW-UPS
# =========================================================

@app.post("/generate-followups")
async def generate_followups(
    request: FollowUpRequest
):

    try:

        print("\nGenerating follow-up questions...")

        followups = generate_followup_questions(
            request.question,
            request.expected_answer,
            request.topic,
            request.difficulty
        )

        print(
            f"Generated {len(followups)} follow-ups"
        )

        return {
            "success": True,

            "followups": [
                followup.model_dump()
                for followup in followups
            ]
        }

    except Exception as e:

        print(
            f"Follow-up generation error: {str(e)}"
        )

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )