import os

from dotenv import load_dotenv
from langchain_mistralai import ChatMistralAI

load_dotenv()


llm = ChatMistralAI(
    model="mistral-small-latest",
    temperature=0.3,
    api_key=os.getenv("MISTRAL_API_KEY")
)