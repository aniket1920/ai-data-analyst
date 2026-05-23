from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.upload_routes import router as upload_router
from app.routes.ai_routes import router as ai_router
from app.routes.dashboard_routes import router as dashboard_router
from app.routes.chat_routes import router as chat_router

app = FastAPI(
    title="Data Insight AI"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://ai-data-analyst-tau.vercel.app",
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(ai_router)
app.include_router(dashboard_router)
app.include_router(chat_router)

@app.get("/")
def home():
    return {
        "message": "Data Insight AI Backend Running"
    }