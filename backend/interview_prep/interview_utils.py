
# from .helper import download_hugging_face_embeddings
# from langchain_pinecone import PineconeVectorStore
# from langchain_openai import ChatOpenAI
# from langchain.chains import create_retrieval_chain
# from langchain.chains.combine_documents import create_stuff_documents_chain
# from langchain_core.prompts import ChatPromptTemplate
# import os
# from config import settings

# os.environ["OPENAI_API_KEY"] = settings.openai_api_key
# os.environ["PINECONE_API_KEY"] = settings.pinecone_api_key
# embeddings = download_hugging_face_embeddings()

# # docsearch = PineconeVectorStore.from_existing_index(
# #     index_name=index_name,
# #     embedding=embeddings
# # )
# # retriever = docsearch.as_retriever(search_type="similarity", search_kwargs={"k":3})
# # chatModel = ChatOpenAI(model="gpt-4o")
# # prompt = ChatPromptTemplate.from_messages([
# #     ("system", "You are an interview assistant. Answer based on the provided documents."),
# #     ("human", "{input}\n\nContext:\n{context}"),
# # ])
# # question_answer_chain = create_stuff_documents_chain(chatModel, prompt)
# # rag_chain = create_retrieval_chain(retriever, question_answer_chain)

# # def get_rag_answer(query: str) -> str:
# #     response = rag_chain.invoke({"input": query})
# #     return response["answer"]