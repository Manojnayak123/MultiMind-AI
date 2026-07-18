from fastapi import APIRouter

from app.models.chat import ChatRequest, ChatResponse
from app.services.chat_service import chat_service

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):

    response = chat_service.process_message(
        request.session_id,
        request.message,
    )

    return ChatResponse(response=response)