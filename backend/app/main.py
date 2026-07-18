from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.chat import router as chat_router
from app.api.upload import router as upload_router

app = FastAPI(
    title="MultiMind AI",
    version="1.0.0",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Routes
app.include_router(chat_router, tags=["Chat"])
app.include_router(upload_router, tags=["File Upload"])


@app.get("/", tags=["Health"])
async def home():
    return {
        "message": "Backend Running 🚀"
    }


@app.get("/health", tags=["Health"])
async def health():
    return {
        "status": "healthy",
        "service": "MultiMind AI",
        "version": "1.0.0",
    }