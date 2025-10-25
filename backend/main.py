# === Start of main.py ===
import uvicorn
import asyncio
from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

# 1. Initialize the FastAPI app
app = FastAPI(
    title="Room Visualizer AI Backend",
    description="Mock API for room segmentation and AI image generation.",
    version="0.1.0"
)

# 2. Set up CORS (Cross-Origin Resource Sharing)
# This is CRITICAL to allow your React frontend (running on http://localhost:5173)
# to make requests to this backend (running on http://localhost:8000).
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Define our API request and response models
# (This helps FastAPI validate data)

class Segment(BaseModel):
    label: str
    id: int

class SegmentationResponse(BaseModel):
    segments: List[Segment]
    segmentation_image_url: str

class GenerationResponse(BaseModel):
    generated_image_url: str

# 4. Define the API Endpoints

@app.get("/")
def read_root():
    """A simple root endpoint to check if the server is running."""
    return {"status": "success", "message": "Backend is running!"}


@app.post("/api/v1/segment", response_model=SegmentationResponse)
async def segment_image(image: UploadFile = File(...)):
    """
    --- MOCK ENDPOINT ---
    This endpoint simulates image segmentation.
    In a real app, it would run a CV model (like SAM) on the image.
    """
    print(f"Received image for segmentation: {image.filename}")

    # Simulate AI processing time
    await asyncio.sleep(2) 

    # Return mock data
    return {
        "segments": [
            {"label": "wall", "id": 1},
            {"label": "floor", "id": 2},
            {"label": "sofa", "id": 3},
            {"label": "window", "id": 4},
        ],
        "segmentation_image_url": "https://placehold.co/1024x768/000/fff?text=Mock+Segment+Mask"
    }


@app.post("/api/v1/generate", response_model=GenerationResponse)
async def generate_image(
    image: UploadFile = File(...), 
    prompt: str = Form(""),
    colors: Optional[str] = Form(None) # Colors as a JSON string, e.g., '["#fff", "#000"]'
):
    """
    --- MOCK ENDPOINT ---
    This endpoint simulates AI image generation.
    In a real app, it would run a model (like Stable Diffusion)
    using the image, mask, and prompt.
    """
    print(f"Received image for generation: {image.filename}")
    print(f"Prompt: {prompt}")
    print(f"Colors: {colors}")

    # Simulate a longer AI processing time
    await asyncio.sleep(4) 

    # Create a placeholder text based on the prompt
    placeholder_text = f"AI Generated Image: {prompt}" if prompt else "AI Recolored Image"

    # Return a mock response
    return {
        "generated_image_url": f"https://placehold.co/1024x768/333/fff?text={placeholder_text.replace(' ', '+')}"
    }

# 5. A convenience to run the server
if __name__ == "__main__":
    print("Starting FastAPI server at http://localhost:8000")
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)

# === End of main.py ===