"""
FastAPI Main Application
------------------------

This is the main entry point for the Steel Scrap Classification API.
It provides REST endpoints for image classification and decision support.

Architecture Overview:
- FastAPI for high-performance async web framework
- TensorFlow model loaded once at startup
- File upload endpoint for image processing
- Decision support logic for industrial automation

Why this design:
- FastAPI provides automatic API documentation
- Async handling for concurrent requests
- Type hints for better code maintainability
- Built-in validation and error handling

Safety Considerations:
- Model uncertainty triggers manual inspection
- Confidence thresholds prevent automation errors
- Clear risk assessment for operators
- Human-in-the-loop decision support

Usage:
1. Start server: uvicorn main:app --reload
2. Access docs: http://localhost:8000/docs
3. Upload image via POST /predict
"""

from fastapi import FastAPI, File, UploadFile, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
import sys
import logging

# Add current directory to Python path for imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from .model import load_model, get_model
from .inference import run_inference
from .logic import create_decision_support_output
from .schemas import PredictionResponse, ErrorResponse, HealthResponse
from .utils import validate_image

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI application
app = FastAPI(
    title="Steel Scrap Classification API",
    description="Industrial decision-support system for steel scrap classification using TensorFlow",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# Global variable to track model loading status
_model_loaded = False

@app.on_event("startup")
async def startup_event():
    """
    Initialize the application on startup.
    
    This function loads the ML model once when the server starts.
    Loading the model at startup prevents repeated loading overhead
    and ensures consistent inference across requests.
    """
    global _model_loaded
    
    try:
        # Attempt to load the model from expected location
        model_path = "../ml/scrap_classifier.h5"
        load_model(model_path)
        _model_loaded = True
        logger.info("✅ Model loaded successfully on startup")
    except FileNotFoundError:
        logger.warning(f"⚠️ Model file not found at {model_path}")
        logger.warning("Please place scrap_classifier.h5 in the ml/ directory")
    except Exception as e:
        logger.error(f"❌ Failed to load model: {str(e)}")
        # Continue without model - will be handled in endpoints

@app.get("/", response_model=dict)
async def root():
    """
    Root endpoint with API information.
    """
    return {
        "message": "Steel Scrap Classification API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """
    Health check endpoint for monitoring service status.
    
    Returns:
        Service health status including model loading state
    """
    try:
        # Check if model is accessible
        if _model_loaded:
            model = get_model()
            model_status = True
            message = "Service healthy - Model loaded and ready"
        else:
            model_status = False
            message = "Service running - Model not loaded"
            
        return HealthResponse(
            status="healthy" if model_status else "degraded",
            model_loaded=model_status,
            message=message
        )
    except Exception as e:
        return HealthResponse(
            status="unhealthy",
            model_loaded=False,
            message=f"Service error: {str(e)}"
        )

@app.post("/predict", response_model=PredictionResponse)
async def predict_scrap_type(file: UploadFile = File(...)):
    """
    Classify steel scrap image with decision support.
    
    This endpoint accepts an image file and returns:
    - Predicted scrap class
    - Confidence assessment
    - Risk level evaluation
    - Recommended industrial action
    - Detailed probability distribution
    - Human-readable explanation
    
    Args:
        file: Image file (JPEG, PNG, etc.)
        
    Returns:
        Complete decision support response
        
    Raises:
        HTTPException: For invalid inputs or processing errors
    """
    # Validate model is loaded
    if not _model_loaded:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Model not loaded. Please ensure scrap_classifier.h5 is in the ml/ directory."
        )
    
    # Validate file type
    if not file.content_type or not file.content_type.startswith('image/'):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid file type. Please upload an image file."
        )
    
    try:
        # Read image data
        image_data = await file.read()
        
        # Validate image integrity
        if not validate_image(image_data):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or corrupted image file."
            )
        
        # Run inference
        prediction_data = run_inference(image_data)
        
        # Create decision support output
        result = create_decision_support_output(prediction_data)
        
        logger.info(f"✅ Prediction completed: {result['predicted_class']} (confidence: {result['confidence_score']})")
        return result
        
    except ValueError as e:
        # Handle processing errors
        logger.error(f"❌ Processing error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        # Handle unexpected errors
        logger.error(f"❌ Unexpected error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error during prediction."
        )

@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    """
    Custom HTTP exception handler for consistent error responses.
    """
    return JSONResponse(
        status_code=exc.status_code,
        content=ErrorResponse(error=exc.detail).dict()
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
