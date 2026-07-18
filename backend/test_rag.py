from app.rag.retriever import retriever

docs = retriever.invoke("Summarize the document")

print(f"Found {len(docs)} documents")

for doc in docs:
    print(doc.page_content[:300])
    print("-" * 50)