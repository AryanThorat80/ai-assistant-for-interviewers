# 🤖 AI Assistant for Interviewers

Building an intelligent technical co-pilot to empower non-technical interviewers during the hiring process.

---

## 💡 The Problem
In many startups, technical interviews are often conducted by non-technical stakeholders. While these interviewers excel at assessing communication, culture fit, and problem-solving, generating insightful technical follow-up questions can be a significant hurdle.

## 🚀 The Solution: AI Assistant for Interviewers
I am building an **AI based copilot for interviewers** that acts as a real-time technical bot. It bridges the gap by providing structured, context-aware guidance during the interview.

### 🛠 Tech Stack & Core Features
The system is designed to provide professional-grade interview support through a seamless RAG (Retrieval-Augmented Generation) pipeline:

*   **PDF Processing:** Automated parsing of Resumes and Job Descriptions via `PyPDF`.
*   **Semantic Intelligence:** Knowledge retrieval using `ChromaDB` and vector embeddings.
*   **Dynamic Q&A Generation:**
    *   Generates technical questions categorized by **Easy / Medium / Hard** difficulty.
    *   Provides **Interviewer Cheat Sheets** (expected answers and key points to listen for).
*   **Intelligent Follow-ups:** The standout feature—it generates context-aware follow-up questions based on the candidate's specific answers, allowing interviewers to probe deeper without needing domain-specific expertise.
*   **Dashboard:** A clean, intuitive `Streamlit` interface to manage the interview flow.

---

## 🏗 Project Status
*   **AI Core & Retrieval System:** ✅ Done
*   **Backend (FastAPI Integration):** ✅ Done
*   **Dashboard:** ✅ Done
*   **Frontend (React):** 🚧 In Progress

---

## 🔗 Live Demo
While I am putting the finishing touches on the React frontend, you can see the system in action here:

👉 **[View Working Example on LinkedIn](https://lnkd.in/p/dMNmYuVe)**

---
*Building it one piece at a time. Stay tuned for the complete release!*
