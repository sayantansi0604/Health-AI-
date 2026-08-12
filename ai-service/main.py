import os
import io

from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_groq import ChatGroq
from langchain_text_splitters import RecursiveCharacterTextSplitter
from pydantic import BaseModel
from pypdf import PdfReader


# Load environment variables
load_dotenv()


# Initialize Groq LLM
llm = ChatGroq(
    model="llama-3.1-8b-instant",
    temperature=0.7
)


# Initialize embedding model
embeddings = HuggingFaceEmbeddings(
    model_name="all-MiniLM-L6-v2"
)


# In-memory vector database
vectorstore = Chroma(
    embedding_function=embeddings
)


# Initialize FastAPI
app = FastAPI(
    title="HealthAI API",
    version="1.0.0"
)


# CORS configuration
origins = [
    "http://localhost:5173",
]

frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    origins.append(frontend_url)


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {
        "status": "Health AI API is running"
    }


class Question(BaseModel):
    query: str
    mode: str | None = None


# ==========================================
# AI QUESTION ENDPOINT
# ==========================================

@app.post("/ask")
def get_question(req: Question):

    print(f"Asking AI: {req.query}")
    print(f"Mode: {req.mode}")

    # Retrieve relevant report context
    search_results = vectorstore.similarity_search(
        req.query,
        k=3
    )

    context = "\n".join(
        [doc.page_content for doc in search_results]
    )


    # Different behavior depending on module
    if req.mode == "symptom-checker":

        prompt = f"""
You are a medical AI assistant.

Analyze the following symptoms and provide:

1. Possible explanations or conditions
2. Important warning signs
3. General next steps
4. When the patient should seek urgent medical attention

Symptoms:
{req.query}

Do not present a diagnosis as certain.
Encourage consultation with a qualified healthcare professional.
"""

    elif req.mode == "disease-info":

        prompt = f"""
You are a helpful medical information assistant.

Provide clear and structured information about:

{req.query}

Include:

1. Overview
2. Common symptoms
3. Causes and risk factors
4. Diagnosis
5. General treatment approaches
6. Prevention or management

Make it educational and do not replace professional medical advice.
"""

    else:

        prompt = f"""
You are a helpful medical AI assistant.

Use the following context from the user's uploaded
medical report to answer their question.

If the answer is not present in the uploaded report,
you may use general medical knowledge.

--- CONTEXT FROM MEDICAL REPORT ---

{context}

--- USER QUESTION ---

{req.query}
"""


    ai_response = llm.invoke(prompt)

    return {
        "status": "Success",
        "received_question": req.query,
        "mode": req.mode,
        "ai_answer": ai_response.content
    }


# ==========================================
# PDF UPLOAD & ANALYSIS ENDPOINT
# ==========================================

@app.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    # Validate file
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )


    print(f"Processing uploaded file: {file.filename}")


    try:

        # Read PDF into memory
        contents = await file.read()

        pdf_reader = PdfReader(
            io.BytesIO(contents)
        )


        # Extract text
        extracted_text = ""

        for page in pdf_reader.pages:

            text = page.extract_text()

            if text:
                extracted_text += text + "\n"


        # Handle scanned/image PDFs
        if not extracted_text.strip():

            return {
                "message": (
                    f"Uploaded '{file.filename}' successfully, "
                    "but no readable text could be extracted."
                ),
                "summary": (
                    "Could not extract text. "
                    "The PDF may contain scanned images."
                )
            }


        # Split document into chunks
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=800,
            chunk_overlap=100
        )

        chunks = text_splitter.split_text(
            extracted_text
        )


        # Clear previous document
        existing_ids = vectorstore.get()["ids"]

        if existing_ids:
            vectorstore.delete(
                ids=existing_ids
            )


        # Store current document
        vectorstore.add_texts(
            chunks
        )


        # Generate report summary
        prompt = f"""
You are a professional medical report analyzer.

Below is text extracted from a patient's medical report.

Provide a structured summary containing:

1. Key Findings & Diagnostic Results
2. Abnormal Values or Areas of Concern
3. General Patient Guidance & Next Steps

Important:
- Do not claim to provide a definitive diagnosis.
- Clearly distinguish factual report findings from general guidance.
- Recommend consultation with a qualified healthcare professional when appropriate.

--- MEDICAL REPORT ---

{extracted_text[:4000]}
"""


        ai_response = llm.invoke(prompt)


        return {
            "message": (
                f"File '{file.filename}' processed successfully!"
            ),
            "summary": ai_response.content
        }


    except Exception as e:

        print(f"Error processing PDF: {str(e)}")

        raise HTTPException(
            status_code=500,
            detail=f"Failed to process PDF file: {str(e)}"
        )