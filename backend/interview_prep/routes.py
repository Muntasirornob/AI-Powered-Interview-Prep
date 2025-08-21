from fastapi import APIRouter, Request
from pydantic import BaseModel

from .helper import download_hugging_face_embeddings
from .helper import load_pdf_file, filter_to_minimal_docs, text_split
from fastapi import UploadFile, File
import os
from config import settings
import shutil
from pinecone import Pinecone, ServerlessSpec
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain_core.prompts import ChatPromptTemplate
from langchain_pinecone import PineconeVectorStore
from langchain.chains import create_retrieval_chain
from langchain_openai import ChatOpenAI
index_name = "ai-interview-prep"



pc = Pinecone(api_key=settings.pinecone_api_key)
os.environ["PINECONE_API_KEY"] = settings.pinecone_api_key

router = APIRouter()
embeddings = download_hugging_face_embeddings()

class QueryRequest(BaseModel):
    query: str

# @router.post("/interview-prep/ask")
# async def ask_interview_question(request: QueryRequest):
#     answer = get_rag_answer(request.query)
#     return {"answer": answer}


@router.post("/interview-prep/upload")
async def upload_and_index_pdf(file: UploadFile = File(...)):
    # Save file
    save_path = os.path.join("data", file.filename)
    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Process PDF
    extracted_data = load_pdf_file(data="data/")
    filter_data = filter_to_minimal_docs(extracted_data)
    text_chunks = text_split(filter_data)

    # Create index if not exists
    if index_name not in pc.list_indexes():
        pc.create_index(
            name=index_name,
            dimension=384,
            metric="cosine",
            spec=ServerlessSpec(cloud="aws", region="us-east-1"),
        )

    # Upsert to Pinecone
    docsearch = PineconeVectorStore.from_documents(
        documents=text_chunks,
        index_name=index_name,
        embedding=embeddings,
    )

    return {"message": "File uploaded and indexed successfully"}



@router.post("/interview-prep/ask")
async def ask_question(request: QueryRequest):
    # Set Pinecone API key for LangChain
    os.environ["PINECONE_API_KEY"] = settings.pinecone_api_key

    # Connect to Pinecone index
    docsearch = PineconeVectorStore.from_existing_index(
        index_name=index_name,
        embedding=embeddings
    )
    retriever = docsearch.as_retriever(search_type="similarity", search_kwargs={"k": 3})

    # Setup LLM and prompt
    chatModel = ChatOpenAI(model="gpt-4o", api_key=settings.openai_api_key)
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an interview assistant. Use the provided context to answer the question."),
        ("human", "{input}\n\nContext:\n{context}"),
    ])
    question_answer_chain = create_stuff_documents_chain(chatModel, prompt)
    rag_chain = create_retrieval_chain(retriever, question_answer_chain)

    # Get answer
    response = rag_chain.invoke({"input": request.query})
    return {"answer": response["answer"]}