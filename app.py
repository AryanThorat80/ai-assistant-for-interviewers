import streamlit as st

from api_client import (
    generate_interview,
    generate_followups
)


st.set_page_config(
    page_title="AI Technical Interviewer",
    page_icon="🎯",
    layout="wide"
)


st.title("AI Assistant For Interviewers")
st.caption(
    "AI-assisted technical interviewing copilot for non-technical interviewers"
)


# --------------------------------------------------
# SIDEBAR
# --------------------------------------------------

with st.sidebar:

    st.header("Interview Setup")

    resume_file = st.file_uploader(
        "Upload Candidate Resume",
        type=["pdf"]
    )

    jd_file = st.file_uploader(
        "Upload Job Description",
        type=["pdf"]
    )

    generate_button = st.button(
        "Generate Interview",
        type="primary"
    )


# --------------------------------------------------
# GENERATE INTERVIEW
# --------------------------------------------------

if generate_button:

    if resume_file is None:
        st.error("Please upload a resume.")

    elif jd_file is None:
        st.error("Please upload a job description.")

    else:

        with st.spinner(
            "Analyzing resume and job description..."
        ):

            result = generate_interview(
                resume_file,
                jd_file
            )

            st.session_state.questions = result["questions"]

        st.success("Interview generated successfully!")


# --------------------------------------------------
# DISPLAY QUESTIONS
# --------------------------------------------------

if "questions" in st.session_state:

    st.divider()

    st.header("Interview Questions")

    for i, question in enumerate(
        st.session_state.questions
    ):

        st.subheader(
            f"Question {i + 1}"
        )


        # --------------------------------------------------
        # DIFFICULTY
        # --------------------------------------------------

        difficulty = question["difficulty"]

        if difficulty.lower() == "easy":
            st.success(f"🟢 {difficulty}")

        elif difficulty.lower() == "medium":
            st.warning(f"🟡 {difficulty}")

        else:
            st.error(f"🔴 {difficulty}")


        # --------------------------------------------------
        # QUESTION
        # --------------------------------------------------

        st.markdown(
            f"### {question['question']}"
        )

        st.caption(
            f"Topic: {question['topic']}"
        )


        # --------------------------------------------------
        # EXPECTED ANSWER
        # --------------------------------------------------

        with st.expander("💡 Expected Answer"):

            st.write(
                question["expected_answer"]
            )

            st.markdown(
                "**What to look for:**"
            )

            for point in question["what_to_look_for"]:

                st.markdown(
                    f"- {point}"
                )


        # --------------------------------------------------
        # FOLLOW-UP
        # --------------------------------------------------

        if st.button(
            "Generate Follow-ups",
            key=f"followup_{i}"
        ):

            with st.spinner(
                "Generating follow-up questions..."
            ):

                followups = generate_followups(
                    question
                )

                st.session_state[
                    f"followups_{i}"
                ] = followups


        # --------------------------------------------------
        # DISPLAY FOLLOW-UPS
        # --------------------------------------------------

        if f"followups_{i}" in st.session_state:

            st.markdown(
                "### 🔎 Follow-up Questions"
            )

            followups = st.session_state[
                f"followups_{i}"
            ]

            for j, followup in enumerate(
                followups,
                1
            ):

                st.markdown(
                    f"**{j}. {followup['question']}**"
                )

                with st.expander(
                    "💡 Show Short Answer"
                ):

                    st.write(
                        followup["expected_answer"]
                    )


        st.divider()