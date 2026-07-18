from fastapi import APIRouter, File, UploadFile

from app.services.file_services import file_service
from app.rag.document_loader import split_document
from app.rag.vector_store import vector_store

router = APIRouter()


@router.post("/upload")
async def upload(file: UploadFile = File(...)):

    path = file_service.save(file)

    if file.filename.lower().endswith(".pdf"):

        text = file_service.extract_pdf(path)

        documents = split_document(text)

        # Add filename metadata
        for doc in documents:
            doc.metadata["filename"] = file.filename

        vector_store.add_documents(documents)

        print(f"Stored {len(documents)} chunks.")
        print(f"Total docs in DB: {vector_store._collection.count()}")

        return {
            "filename": file.filename,
            "characters": len(text),
            "chunks": len(documents),
            "message": "Document indexed successfully!"
        }

    return {
        "message": "Unsupported file type."
    }