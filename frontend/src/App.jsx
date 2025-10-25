import React, {
  useState,
  useRef,
  useEffect,
  createContext,
  useContext,
} from "react";
import {
  Upload,
  Palette,
  Wand2,
  Loader2,
  X,
  Image as ImageIcon,
  Sun,
  Moon,
} from "lucide-react";
import "./App.css";

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {}, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* The main container's class will be toggled */}
      <div className={`app-container ${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};

const useTheme = () => useContext(ThemeContext);

// --- Theme Toggle Button ---
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="icon-button"
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? <Moon /> : <Sun />}
    </button>
  );
};

const ColorPalette = ({ onColorSelect, selectedColor }) => {
  const colors = [
    "#ffffff",
    "#e0e0e0",
    "#9e9e9e",
    "#424242",
    "#000000",
    "#ef9a9a",
    "#f44336",
    "#b71c1c",
    "#f48fb1",
    "#e91e63",
    "#880e4f",
    "#ce93d8",
    "#9c27b0",
    "#4a148c",
    "#b39ddb",
    "#673ab7",
    "#311b92",
    "#9fa8da",
    "#3f51b5",
    "#1a237e",
    "#90caf9",
    "#2196f3",
    "#0d47a1",
    "#81d4fa",
    "#03a9f4",
    "#01579b",
    "#80deea",
    "#00bcd4",
    "#006064",
    "#80cbc4",
    "#009688",
    "#004d40",
    "#a5d6a7",
    "#4caf50",
    "#1b5e20",
    "#c5e1a5",
    "#8bc34a",
    "#33691e",
    "#e6ee9c",
    "#cddc39",
    "#827717",
    "#fff59d",
    "#ffeb3b",
    "#f57f17",
    "#ffe082",
    "#ffc107",
    "#ff6f00",
    "#ffcc80",
    "#ff9800",
    "#e65100",
    "#ffab91",
    "#ff5722",
    "#bf360c",
    "#bcaaa4",
    "#795548",
    "#3e2723",
  ];

  return (
    <div className="sidebar">
      <h3 className="sidebar-title">Color Palette</h3>
      <div className="color-grid">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => onColorSelect(color)}
            className={`color-swatch ${
              selectedColor === color ? "selected" : ""
            }`}
            style={{ backgroundColor: color }}
            title={color}
          />
        ))}
      </div>

      <h3 className="sidebar-title">AI Themes</h3>
      <div className="theme-buttons">
        <button className="theme-button">Modern Minimalist</button>
        <button className="theme-button">Cozy Cottage</button>
        <button className="theme-button">Bohemian Chic</button>
      </div>
    </div>
  );
};

// --- Image Uploader Component ---
const ImageUploader = ({ onImageUpload }) => {
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="uploader-container"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <label className="uploader-dropzone">
        <Upload className="uploader-icon" />
        <span className="uploader-text-main">
          Click to upload or drag & drop
        </span>
        <span className="uploader-text-sub">PNG, JPG, or WEBP</span>
        <input
          type="file"
          accept="image/*"
          className="hidden-input"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};

// --- Main Application Component ---
function RoomVisualizerApp() {
  const [image, setImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState("#ffffff");
  const [selectionPins, setSelectionPins] = useState([]);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [prompt, setPrompt] = useState("");

  const imageContainerRef = useRef(null);

  const handleImageUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target.result);
      setGeneratedImage(null);
      setSelectionPins([]);
    };
    reader.readAsDataURL(file);
  };

  const handleImageClick = (e) => {
    if (!imageContainerRef.current || generatedImage) return;

    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setSelectionPins([...selectionPins, { x, y, color: selectedColor }]);
  };

  const handleGenerate = async () => {
    if (!image) return;
    setIsLoading(true);
    setGeneratedImage(null);

    const response = await fetch(image);
    const imageBlob = await response.blob();
    const imageFile = new File([imageBlob], "uploaded_image.jpg", {
      type: imageBlob.type,
    });

    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("prompt", prompt);

    const pinColors = selectionPins.map((pin) => pin.color);
    formData.append("colors", JSON.stringify(pinColors));

    try {
      const backendUrl =
        "https://yagggy-ai-room-visualizer-backend.hf.space/api/v1/generate";

      const apiResponse = await fetch(backendUrl, {
        method: "POST",
        body: formData,
      });

      if (!apiResponse.ok) {
        throw new Error(`API Error: ${apiResponse.statusText}`);
      }

      const result = await apiResponse.json();

      setGeneratedImage(result.generated_image_url);
    } catch (error) {
      console.error("Failed to generate image:", error);

      setGeneratedImage(
        "https://placehold.co/1024x768/f00/fff?text=Generation+Failed"
      );
    } finally {
      setIsLoading(false);
      setSelectionPins([]);
    }
  };

  return (
    <>
      <ColorPalette
        onColorSelect={setSelectedColor}
        selectedColor={selectedColor}
      />

      <div className="main-content">
        <div className="top-bar">
          <div className="prompt-container">
            <Wand2 />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Type your creative idea (e.g., 'make the walls light blue')"
              className="prompt-input"
            />
          </div>
          <div className="controls-container">
            <ThemeToggle />
            <button
              onClick={() => {
                setImage(null);
                setGeneratedImage(null);
              }}
              className="control-button"
              title="Upload a different image"
            >
              <ImageIcon />
              <span>New Image</span>
            </button>
            <button
              onClick={handleGenerate}
              disabled={isLoading || !image}
              className="control-button generate-button"
            >
              {isLoading ? <Loader2 className="spinner" /> : "Generate"}
            </button>
          </div>
        </div>

        {!image ? (
          <ImageUploader onImageUpload={handleImageUpload} />
        ) : (
          <div className="image-display-area">
            <div
              className="image-interaction-container"
              ref={imageContainerRef}
            >
              {generatedImage && !isLoading && (
                <div className="generated-image-container">
                  <img
                    src={generatedImage}
                    alt="AI Generated Result"
                    className="main-image"
                  />
                  <button
                    onClick={() => setGeneratedImage(null)}
                    className="close-preview-button"
                    title="Close preview"
                  >
                    <X />
                  </button>
                </div>
              )}

              {isLoading && (
                <div className="loading-overlay">
                  <Loader2 className="spinner" />
                  <span>AI is re-imagining your room...</span>
                </div>
              )}

              <img
                src={image}
                alt="Uploaded room"
                onClick={handleImageClick}
                className="main-image"
                style={{ opacity: generatedImage ? 0.5 : 1 }}
              />

              {!generatedImage &&
                selectionPins.map((pin, index) => (
                  <div
                    key={index}
                    className="selection-pin"
                    style={{
                      left: `${pin.x * 100}%`,
                      top: `${pin.y * 100}%`,
                      backgroundColor: pin.color,
                    }}
                  />
                ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RoomVisualizerApp />
    </ThemeProvider>
  );
}
