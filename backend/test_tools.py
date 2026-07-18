from app.tools.tool_registry import tool_registry

calculator = tool_registry.get("calculator")

print(calculator.run("245 * 874"))
print(calculator.run("(10 + 5) / 3"))