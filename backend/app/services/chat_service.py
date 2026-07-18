from app.memory.conversation import conversation_memory
from app.services.agent_manager import agent_manager


class ChatService:

    def process_message(
        self,
        session_id: str,
        message: str,
    ):

        conversation_memory.add_message(
            session_id,
            "User",
            message,
        )

        history = conversation_memory.format_history(
            session_id
        )

        result = agent_manager.run(
            message,
            history,
        )

        conversation_memory.add_message(
            session_id,
            "Assistant",
            result["response"],
        )

        return result["response"]


chat_service = ChatService()