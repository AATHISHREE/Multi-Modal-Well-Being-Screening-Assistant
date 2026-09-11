from pathlib import Path

try:
    from langchain.document_loaders import TextLoader
    from langchain.embeddings import OpenAIEmbeddings
    from langchain.vectorstores import Chroma
except ImportError:  # pragma: no cover
    TextLoader = None
    OpenAIEmbeddings = None
    Chroma = None

base_dir = Path(__file__).resolve().parents[1]
docs_path = base_dir / "data" / "wellness_docs"

vectorstore = None

if TextLoader is not None and OpenAIEmbeddings is not None and Chroma is not None:
    loader = TextLoader(str(docs_path / "mental_health_tips.txt"))
    docs = loader.load()
    vectorstore = Chroma.from_documents(
        documents=docs,
        embedding=OpenAIEmbeddings()
    )


def get_wellness_suggestions(query):
    if vectorstore is not None:
        results = vectorstore.similarity_search(query, k=3)
        return [doc.page_content for doc in results]

    suggestions = []
    for file in sorted(docs_path.glob("*.txt")):
        text = file.read_text(encoding="utf-8")
        if query.lower() in text.lower():
            suggestions.append(text[:300])
    return suggestions[:3] if suggestions else ["Practice mindful breathing and maintain a consistent sleep routine."]