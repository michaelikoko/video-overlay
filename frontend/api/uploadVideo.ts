// api/uploadVideo.ts (create this file)
import { SubmissionData } from '@/types'

export async function uploadToBackend(data: SubmissionData): Promise<string> {
  try {
    const formData = new FormData();
    console.log(data)
    const videoResponse = await fetch(data.video.uri);
    const videoBlob = await videoResponse.blob();
    formData.append('video', videoBlob, data.video.fileName || 'video.mp4');
    
    formData.append('metadata', JSON.stringify(data));
    
    const response = await fetch('http://0.0.0.0:8000/api/upload', {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }
    
    const result = await response.json();
    return result.job_id;
    
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
}