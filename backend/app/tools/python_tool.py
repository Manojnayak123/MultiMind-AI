import io
import contextlib

from langchain_core.tools import tool


@tool
def python_executor(code: str) -> str:
    """
    Execute Python code and return stdout.

    Input should be valid Python code.
    """

    output = io.StringIO()

    try:
        with contextlib.redirect_stdout(output):

            exec(
                code,
                {
                    "__builtins__": __builtins__,
                },
            )

        result = output.getvalue()

        if result.strip():
            return result

        return "Code executed successfully."

    except Exception as e:
        return str(e)