from langchain_core.tools import tool

from app.rag.retriever import retriever


@tool
def document_search(query: str) -> str:
    """
    Search uploaded documents.
    """

    docs = retriever.invoke(query)

    return "\n\n".join(
        doc.page_content
        for doc in docs
    )