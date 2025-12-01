# Video Editor App
A mobile video editing application built with React Native (Expo) and FastAPI.
*This is an active learning project. More features coming soon.*

This project demonstrates a video editor where users can add text, image, and video overlays with timing and positioning controls

## Tech Stack
- **Frontend:** React Native, Expo, TypeScript, NativeWind
- **Backend:** FastAPI, Python, ffmpeg
- **State Management:** React Context API

## Setup

### Frontend
```bash
cd frontend
npm install
npx expo start
```

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```