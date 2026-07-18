from app.tools.calculator_tool import calculator
from app.tools.python_tool import python_executor
from app.tools.search_tool import web_search
from app.tools.rag_tool import document_search

TOOLS = [
    calculator,
    python_executor,
    web_search,
    document_search,
]