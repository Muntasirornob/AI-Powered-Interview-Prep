# AI Interview Prep Dashboard

A full-stack application for AI-powered interview preparation, resume analysis, and company insights.  
Built with FastAPI (Python backend), Next.js (React frontend), LangChain, Pinecone, and OpenAI.

---

## Features

- **RAG-based Interview Chatbot:**  
  Upload PDFs and ask questions; answers are generated using Retrieval-Augmented Generation (RAG) with Pinecone and OpenAI.
- **Automatic Q&A Generation:**  
  Generate interview questions and answers from uploaded documents.
- **Resume & Cover Letter Analysis:**  
  Get feedback and suggestions for your resume and cover letter.
- **Company Insights:**  
  Extract and display company information from uploaded files.

---

## Tech Stack

- **Frontend:** Next.js, Tailwind CSS, shadcn/ui
- **Backend:** FastAPI, LangChain, Pinecone, OpenAI
- **Vector DB:** Pinecone
- **LLM:** OpenAI GPT-4o (or compatible)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/interview-prep-dashboard.git
cd interview-prep-dashboard
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
# Add your API keys to .env (see .env.example)
uvicorn main:app --reload
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file in the `backend` folder with your secrets:

```
OPENAI_API_KEY=your-openai-key
PINECONE_API_KEY=your-pinecone-key
PINECONE_ENVIRONMENT=your-pinecone-env
```

---

## Usage

- Go to [http://localhost:3000](http://localhost:3000) for the frontend.
- Upload PDFs, ask questions, and explore other features.

---

## Contributing

Pull requests are welcome!  
Please open an issue first to discuss major changes.

---


## Disclaimer

**Do not commit your `.env` files or API keys.**  
