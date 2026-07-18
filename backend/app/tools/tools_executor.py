from app.tools.models import ToolRequest
from app.tools.tool_registry import tool_registry


class ToolExecutor:

    def execute(
        self,
        request: ToolRequest,
    ):

        tool = tool_registry.get(
            request.tool_name
        )

        if tool is None:

            raise ValueError(
                f"Unknown tool: {request.tool_name}"
            )

        return tool.run(
            **request.arguments
        )


tool_executor = ToolExecutor()