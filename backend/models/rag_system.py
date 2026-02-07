from langchain.document_loaders import TextLoader
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma

# Load wellness documents
loader = TextLoader("data/wellness_docs/mental_health_tips.txt")
docs = loader.load()

# Create vector store
vectorstore = Chroma.from_documents(
    documents=docs,
    embedding=OpenAIEmbeddings()
)

def get_wellness_suggestions(query):
    results = vectorstore.similarity_search(query, k=3)
    return [doc.page_content for doc in results]