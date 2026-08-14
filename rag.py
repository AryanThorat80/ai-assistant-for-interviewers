from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma


embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)


def create_vectorstore(text, collection_name):
    chunks = text_splitter.split_text(text)

    vectorstore = Chroma.from_texts(
        texts=chunks,
        embedding=embeddings,
        collection_name=collection_name,
        persist_directory="data/chroma"
    )

    return vectorstore


def retrieve_relevant_text(vectorstore, query, k=5):
    documents = vectorstore.similarity_search(query, k=k)

    return documents