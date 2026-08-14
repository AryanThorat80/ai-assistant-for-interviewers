const API_URL = "http://localhost:8000";


// =====================================================
// ANALYZE CANDIDATE
// =====================================================

export async function analyzeCandidate(
  resume,
  jobDescription
) {

  console.log("Starting candidate analysis...");

  const formData = new FormData();

  formData.append(
    "resume",
    resume
  );

  formData.append(
    "job_description",
    jobDescription
  );


  const response = await fetch(
    `${API_URL}/generate-interview`,
    {
      method: "POST",
      body: formData,
    }
  );


  if (!response.ok) {

    const errorText =
      await response.text();

    console.error(
      "FastAPI error:",
      errorText
    );

    throw new Error(
      errorText ||
      "Failed to analyze candidate."
    );
  }


  const data =
    await response.json();


  console.log(
    "Candidate analysis received:",
    data
  );


  return data;
}


// =====================================================
// GENERATE FOLLOW-UP QUESTIONS
// =====================================================

export async function generateFollowups(
  question
) {

  console.log(
    "Generating follow-up questions..."
  );


  const response = await fetch(
    `${API_URL}/generate-followups`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({

        question:
          question.question,

        expected_answer:
          question.expected_answer,

        topic:
          question.topic,

        difficulty:
          question.difficulty,

      }),
    }
  );


  if (!response.ok) {

    const errorText =
      await response.text();

    console.error(
      "FastAPI error:",
      errorText
    );

    throw new Error(
      errorText ||
      "Failed to generate follow-ups."
    );
  }


  const data =
    await response.json();


  console.log(
    "Follow-ups received:",
    data
  );


  return data.followups;
}