from llm import llm
from pydantic import BaseModel
from typing import List

class CandidateAnalysis(BaseModel):
    candidate_name: str
    target_role: str
    fit_score: int
    fit_verdict: str
    strengths: List[str]
    gaps: List[str]
    matched_skills: List[str]
    missing_skills: List[str]

class InterviewQuestion(BaseModel):
    question: str
    difficulty: str
    topic: str
    expected_answer: str
    what_to_look_for: List[str]


class InterviewQuestions(BaseModel):
    questions: List[InterviewQuestion]

analysis_llm = llm.with_structured_output(CandidateAnalysis)
structured_llm = llm.with_structured_output(InterviewQuestions)

def analyze_candidate(context, job_description):

    prompt = f"""
        You are evaluating a candidate for a job.

        Candidate information:
        {context}

        Job Description:
        {job_description}

        Analyze how well the candidate fits the role.

        Return:

        - candidate_name
        - target_role
        - fit_score
        - fit_verdict
        - strengths
        - gaps
        - matched_skills
        - missing_skills

        Rules:

        1. fit_score must be an integer from 0 to 100.
        2. Be brutally honest and objective.
        3. Only consider skills and experience actually supported by the resume.
        4. Do not assume that a skill is present just because it is related
        to another skill.
        5. If the job requires something that the resume does not demonstrate,
        put it in missing_skills or gaps.
        6. Do not inflate the score to make the candidate look better.
        7. strengths should contain 3-5 concise points.
        8. gaps should contain 2-5 concise points.
        9. matched_skills should contain skills explicitly supported by the
        candidate and relevant to the JD.
        10. missing_skills should contain important JD requirements that are
            not demonstrated in the resume.
        11. fit_verdict should be a short honest statement such as:
            "Strong fit", "Good fit with some gaps", "Moderate fit",
            or "Weak fit".
        12. Do not make a hiring decision. Assess technical alignment only.
    """

    response = analysis_llm.invoke(prompt)

    return response

def generate_interview_questions(context, job_description):

    prompt = f"""
You are a technical interviewer helping a non-technical interviewer.

Candidate information:
{context}

Job Description:
{job_description}

Generate 8 technical interview questions based on the candidate's
actual experience and the job description.

Difficulty distribution:
- 3 Easy
- 3 Medium
- 2 Hard

For every question provide:

- question
- difficulty
- topic
- expected_answer
- what_to_look_for

Rules:

- Do not invent experience that is not present in the resume.
- Questions should test actual technical understanding.
- Keep questions relevant to both the candidate's experience and the job description.
- expected_answer must be a SHORT interviewer cheat sheet, maximum 2-3 sentences.
- Do not write explanations, tutorials, or long paragraphs.
- what_to_look_for must be a list of 3-5 short key points that the interviewer should listen for.
- Keep each key point concise.
"""

    response = structured_llm.invoke(prompt)

    return response.questions

class FollowUpQuestion(BaseModel):
    question: str
    expected_answer: str


class FollowUpQuestions(BaseModel):
    follow_ups: List[FollowUpQuestion]


structured_followup_llm = llm.with_structured_output(FollowUpQuestions)


def generate_followup_questions(
    original_question,
    expected_answer,
    topic,
    difficulty
):
    prompt = f"""
You are a technical interviewer helping a non-technical interviewer.

Original Question:
{original_question}

Expected Answer:
{expected_answer}

Topic:
{topic}

Difficulty:
{difficulty}

Generate exactly 3 follow-up questions.

Rules:
- All follow-ups must stay related to the original topic.
- Each question should explore a different aspect of the topic.
- Questions should progressively probe the candidate's understanding.
- Do not ask unrelated questions.
- Keep the questions concise.
- Keep each expected answer SHORT: maximum 2 sentences.
- The expected answer is a reference for the interviewer, not an essay.
- Do not invent candidate experience.

Return exactly 3 follow-up questions with their short expected answers.
"""

    response = structured_followup_llm.invoke(prompt)

    return response.follow_ups