# app/api/routes/upload.py
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from app.models.schemas import SubmissionData, UploadResponse
from app.core.config import settings
import json
import uuid
from pathlib import Path
import aiofiles

router = APIRouter()

# In-memory job storage (use Redis/DB in production)
jobs = {}

@router.post("/upload", response_model=UploadResponse)
async def upload_video(
    video: UploadFile = File(...),
    metadata: str = Form(...)
):
    """
    Upload video file with overlay metadata.
    
    Frontend should send:
    - video: File (the actual video file)
    - metadata: JSON string of SubmissionData
    """
    try:
        # Parse metadata
        submission_data = SubmissionData.model_validate_json(metadata)
        
        # Generate unique job ID
        job_id = str(uuid.uuid4())
        
        # Save video file
        video_path = Path(settings.UPLOAD_DIR) / f"{job_id}_{video.filename}"
        async with aiofiles.open(video_path, 'wb') as f:
            content = await video.read()
            await f.write(content)
        
        # Store job info
        jobs[job_id] = {
            "status": "pending",
            "video_path": str(video_path),
            "metadata": submission_data.model_dump(),
            "output_path": None
        }
        
        # Log for debugging
        print(f"\n=== NEW JOB: {job_id} ===")
        print(f"Video saved: {video_path}")
        print(f"Overlays: {len(submission_data.overlays)}")
        for i, overlay in enumerate(submission_data.overlays):
            if overlay.type == "text":
                print(f"  [{i}] Text: '{overlay.content}' at ({overlay.position.x}, {overlay.position.y})")
                print(f"      Time: {overlay.start_time}s - {overlay.end_time}s")
                print(f"      Color: {overlay.color}")
        
        return UploadResponse(
            job_id=job_id,
            message="Upload successful. Processing will start shortly.",
            overlays_count=len(submission_data.overlays)
        )
        
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid metadata JSON")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")


@router.get("/status/{job_id}")
async def get_status(job_id: str):
    """Check processing status of a job."""
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    
    job = jobs[job_id]
    return {
        "job_id": job_id,
        "status": job["status"],
        "message": f"Job is {job['status']}"
    }


@router.get("/result/{job_id}")
async def get_result(job_id: str):
    """Get the result of a completed job."""
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    
    job = jobs[job_id]
    
    if job["status"] != "completed":
        raise HTTPException(
            status_code=400, 
            detail=f"Job is not completed. Current status: {job['status']}"
        )
    
    if not job["output_path"]:
        raise HTTPException(status_code=500, detail="Output file not found")
    
    return {
        "job_id": job_id,
        "status": "completed",
        "download_url": f"/api/download/{job_id}",
        "output_path": job["output_path"]
    }