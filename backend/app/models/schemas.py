from pydantic import BaseModel
from typing import List, Literal

class Position(BaseModel):
    x: int
    y: int

class OverlayMetadata(BaseModel):
    type: Literal['text', 'image', 'video']
    position: Position
    start_time: float
    end_time: float
    content: str
    color: str | None = None  

class VideoMetadata(BaseModel):
    uri: str
    fileName: str | None
    width: int | None
    height: int | None
    duration: float | None

class SubmissionData(BaseModel):
    video: VideoMetadata
    overlays: List[OverlayMetadata]

class UploadResponse(BaseModel):
    job_id: str
    message: str
    overlays_count: int