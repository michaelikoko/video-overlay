# app/main.py - UPDATE to include router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.routes import upload  # Add this import

app = FastAPI(
    title="Video Editor API",
    description="Backend for video editing with overlays",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Hello World! Video Editor API is running 🎬",
        "status": "active",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "upload_dir": settings.UPLOAD_DIR,
        "output_dir": settings.OUTPUT_DIR
    }

app.include_router(upload.router, prefix="/api", tags=["upload"])