from pydantic import BaseModel


class ToolRequest(BaseModel):
    tool_name: str
    arguments: dict


class ToolResponse(BaseModel):
    success: bool
    output: str
    error: str | None = None