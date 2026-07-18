from app.tools.models import ToolRequest
from app.tools.tools_executor import tool_executor

request = ToolRequest(
    tool_name="calculator",
    arguments={
        "expression": "25 * 25"
    }
)

response = tool_executor.execute(request)

print(response)