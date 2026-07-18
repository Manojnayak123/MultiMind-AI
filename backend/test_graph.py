from app.graph.builder import graph

queries = [
    "What is Artificial Intelligence?",
    "Write a Python function to reverse a string.",
    "Write an SQL query to find duplicate records.",
]

for query in queries:
    print("=" * 50)
    print("User:", query)

    result = graph.invoke(
        {
            "user_input": query,
            "response": "",
            "next_agent": "",
            "reasoning": "",
        }
    )

    print("Agent:", result["next_agent"])
    print("Reasoning:", result["reasoning"])
    print("Response:", result["response"][:150], "...")