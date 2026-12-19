from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, HttpUrl

from backend.url_analyzer import analyze_url

app = FastAPI(
    title="CyberShield API",
    description="Cybersecurity URL Threat Analysis API",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class URLRequest(BaseModel):
    url: str


@app.get("/")
def home():
    return {
        "message": "CyberShield Backend API is running"
    }


@app.post("/analyze")
def analyze(request: URLRequest):
    result = analyze_url(request.url)
    return result