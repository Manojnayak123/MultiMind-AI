from collections import defaultdict


class ConversationMemory:
    def __init__(self):
        self.memory = defaultdict(list)

    def add_message(self, session_id: str, role: str, content: str):
        self.memory[session_id].append(
            {
                "role": role,
                "content": content,
            }
        )

    def get_history(self, session_id: str):
        return self.memory[session_id]

    def format_history(self, session_id: str):
        history = self.memory[session_id]

        return "\n".join(
            f"{m['role']}: {m['content']}"
            for m in history
        )


conversation_memory = ConversationMemory()