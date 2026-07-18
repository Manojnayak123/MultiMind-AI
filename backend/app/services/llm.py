import os

from dotenv import load_dotenv
from langchain_groq import ChatGroq

from app.services.tools import TOOLS

load_dotenv()

base_llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0,
    api_key=os.getenv("GROQ_API_KEY"),
)

# LLM with tool calling enabled
tool_llm = base_llm.bind_tools(TOOLS)