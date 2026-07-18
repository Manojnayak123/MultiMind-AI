from langchain_core.messages import (
    HumanMessage,
    SystemMessage,
    ToolMessage,
)

from app.services.llm import tool_llm
from app.services.tools import TOOLS


class BaseAgent:
    def __init__(self, system_prompt: str):
        self.system_prompt = system_prompt

    def run(self, user_input: str, history: str):
        # Initial conversation
        messages = [
            SystemMessage(content=self.system_prompt),
            HumanMessage(
                content=f"""
Conversation History:

{history}

Current User Message:

{user_input}
"""
            ),
        ]

        # First LLM call
        response = tool_llm.invoke(messages)

        # If no tool is needed, return the response directly
        if not response.tool_calls:
            return response.content

        print("\n===== TOOL CALLS =====")
        print(response.tool_calls)
        print("======================\n")

        # Add the assistant's tool call message
        messages.append(response)

        # Create a lookup table for tools
        tool_map = {
            tool.name: tool
            for tool in TOOLS
        }

        # Execute each requested tool
        for tool_call in response.tool_calls:

            tool_name = tool_call["name"]
            tool_args = tool_call["args"]

            tool = tool_map.get(tool_name)

            if tool is None:
                print(f"Unknown tool: {tool_name}")
                continue

            print(f"Executing Tool: {tool_name}")
            print(f"Arguments: {tool_args}")

            try:
                tool_result = tool.invoke(tool_args)

                print(f"Result: {tool_result}")

                messages.append(
                    ToolMessage(
                        content=str(tool_result),
                        tool_call_id=tool_call["id"],
                    )
                )

            except Exception as e:
                messages.append(
                    ToolMessage(
                        content=f"Tool execution failed: {str(e)}",
                        tool_call_id=tool_call["id"],
                    )
                )

        # Final LLM call with tool results
        final_response = tool_llm.invoke(messages)

        return final_response.content