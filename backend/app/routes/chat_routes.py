import os

from fastapi import APIRouter
from pydantic import BaseModel

from groq import Groq
from dotenv import load_dotenv

from app.services.dataset_service import get_dataset

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)

class ChatRequest(BaseModel):
    question: str


@router.post("/")
async def chat_with_data(request: ChatRequest):

    try:

        dataset = get_dataset()

        if dataset is None:
            return {
                "success": False,
                "error": "No dataset uploaded"
            }

        df = dataset["df"]

        # SAMPLE DATA
        sample_rows = df.head(15).to_string()

        # COLUMN NAMES
        columns = list(df.columns)

        prompt = f"""
You are an expert AI Data Analyst.

Dataset Columns:
{columns}

Dataset Sample:
{df.head(5).to_string(index=False)}

User Question:
{request.question}

Instructions:
- Answer naturally like a data analyst
- Keep answers concise
- Use dataset context
- Do not dump raw dataframe
- Give insights when possible
"""

        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.3,
            max_tokens=300
        )

        answer = completion.choices[0].message.content

        return {
            "success": True,
            "answer": answer
        }

    except Exception as e:

        print(e)

        return {
            "success": False,
            "error": str(e)
        }