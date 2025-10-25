# AI Room Interior Visualizer

Welcome! This is a full-stack web application that allows you to re-imagine your living space using the power of generative AI.

You can upload a photo of any room, type a descriptive prompt (like "a cozy, minimalist room with light blue walls"), and the AI will generate a new version of your room based on your idea.

## ⚠️ Performance Disclaimer: Patience is Key!

This project is a demonstration and is hosted on a **free-tier CPU-only server** on Hugging Face Spaces.

**What does this mean?**

- **The AI generation process is VERY SLOW.**

- Please expect a wait time of **5 to 15 minutes** for your new image to be generated after you click the "Generate" button.

- The loading spinner is working! Please be patient and do not close the tab.

**Why is it so slow?**
AI models like Stable Diffusion (which this project uses) require immense processing power. They are designed to run on powerful, specialized hardware called **GPUs** (Graphics Processing Units). A GPU can perform thousands of calculations at once, generating an image in seconds.

This project is a fully functional proof-of-concept, but for real-world speed, it would be deployed on a paid GPU-powered server.

## Features

- **Image Upload:** Upload any JPG, PNG, or WEBP image of a room.

- **AI Prompting:** Use natural language to describe the changes you want to see.

- **AI Generation:** Get a completely new, AI-generated image that combines your original room's layout with your text prompt.

- **Color Picker:** (Frontend Feature) Select colors to help visualize your ideas (note: these are not yet connected to the AI generation).

### 1. The Frontend (Client-side)

- **Technology:** **React**

- **Styling:** Vanilla CSS

### 2. The Backend (Server-side)

- **Technology:** **FastAPI** (Python)

- **Hosting:** Deployed on **Hugging Face Spaces**.

### 3. The AI Model

- **Technology:** **Stable Diffusion (Image-to-Image)** via the `diffusers` library.

- **How it works:**

  1. The backend server loads the `runwayml/stable-diffusion-v1-5` model into memory.

  2. It takes your uploaded **original image** as a starting point.

  3. It takes your **text prompt** (e.g., "a modern room with green walls").

  4. It uses the AI model to "re-draw" your original image, guided by your prompt, to create a new image.

  5. It saves the new image and sends the public URL back to the frontend, which then displays it to you.

## How to Use

1. Open the web application.

2. Click the "Upload" box to select an image of a room from your computer.

3. Once the image is loaded, type a descriptive prompt in the text box at the top (e.g., "A boho-style bedroom with lots of plants and rattan furniture").

4. Click the **"Generate"** button.

5. **Wait!** The loading spinner will appear. As explained in the disclaimer, this will take **5-15 minutes**.

6. When the AI is finished, the new image will appear on your screen.

## Future Improvements

- **Deploy to a GPU Server:** The #1 priority would be to move this to a GPU-powered service (like a paid Hugging Face tier) to reduce generation time from 15 minutes to 15 seconds.

- **Image Segmentation (SAM):** Implement the original idea of automatically detecting parts of the room (walls, floor, sofa) using a model like the Segment Anything Model (SAM). This would allow the AI to _only_ change the specific parts you select.
