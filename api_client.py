import requests


API_URL = "http://127.0.0.1:8000"


def generate_interview(resume_file, jd_file):

    response = requests.post(
        f"{API_URL}/generate-interview",
        files={
            "resume": (
                resume_file.name,
                resume_file.getvalue(),
                "application/pdf"
            ),
            "job_description": (
                jd_file.name,
                jd_file.getvalue(),
                "application/pdf"
            )
        }
    )

    response.raise_for_status()

    return response.json()


def generate_followups(question):

    response = requests.post(
        f"{API_URL}/generate-followups",
        json={
            "question": question["question"],
            "expected_answer": question["expected_answer"],
            "topic": question["topic"],
            "difficulty": question["difficulty"]
        }
    )

    response.raise_for_status()

    return response.json()["followups"]