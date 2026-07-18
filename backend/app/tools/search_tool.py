import os

from dotenv import load_dotenv
from langchain_core.tools import tool
from tavily import TavilyClient

load_dotenv()

client = TavilyClient(
    api_key=os.getenv("TAVILY_API_KEY")
)


@tool
def web_search(query: str) -> str:
    """
    Search the web for recent information.
    """

    response = client.search(
        query=query,
        search_depth="advanced",
        max_results=5,
    )

    results = []

    for item in response["results"]:
        results.append(
            f"""
Title: {item['title']}

Content:
{item['content']}

URL:
{item['url']}
"""
        )

    return "\n\n".join(results)