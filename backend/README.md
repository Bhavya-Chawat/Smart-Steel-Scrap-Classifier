# Steel Scrap Classification Backend

FastAPI backend for industrial steel scrap classification with decision support.

## Overview

This backend provides a REST API for classifying steel scrap images using a pre-trained TensorFlow model. It includes decision-support logic to help industrial operators make safe sorting decisions.

## Features

- **Image Classification**: Classifies steel scrap into heavy, light, or shredded steel
- **Decision Support**: Provides confidence levels, risk assessment, and recommended actions
- **Safety Logic**: Low confidence predictions trigger manual inspection requirements
- **Industrial Focus**: Designed for mechanical engineering and automation contexts

## Architecture

```
FastAPI Backend
     │
     │  HTTP POST /predict (image)
     ▼
TensorFlow Inference
     │
     ▼
Decision Support Logic
     │
     ▼
Industrial Recommendations
```

## Installation

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Place your trained model:
```bash
# Copy scrap_classifier.h5 to the ml/ directory
cp /path/to/your/scrap_classifier.h5 ml/
```

## Running the Server

```bash
# Development mode
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Production mode
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## API Endpoints

### Health Check
- **GET** `/health` - Check service status and model loading

### Prediction
- **POST** `/predict` - Classify steel scrap image
  - Input: Image file (multipart/form-data)
  - Output: Classification with decision support

### API Documentation
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## Decision Support Logic

### Confidence Levels
- **HIGH** (≥0.90): Model very confident, low risk
- **MEDIUM** (≥0.70): Model reasonably confident, moderate risk  
- **LOW** (<0.70): Model uncertain, high risk - manual inspection required

### Risk Assessment
- **Low Risk**: Automated processing safe
- **Moderate Risk**: Automated processing with monitoring
- **High Risk**: Manual inspection required

### Safety Philosophy
This is a **decision-support system**, not full automation. Human operators remain in control for safety-critical decisions. Low confidence predictions always require manual verification.

## Model Requirements

- **Format**: TensorFlow/Keras .h5 file
- **Input**: 224×224 RGB images
- **Normalization**: Pixel values 0-1 (divide by 255.0)
- **Classes**: heavy_steel, light_steel, shredded_steel (in this order)

## Response Format

```json
{
  "predicted_class": "light_steel",
  "confidence_score": 0.447,
  "confidence_level": "LOW",
  "risk_level": "HIGH RISK – Manual Inspection Required",
  "recommended_action": "Send to manual sorting line",
  "probabilities": {
    "heavy_steel": 0.41,
    "light_steel": 0.45,
    "shredded_steel": 0.13
  },
  "explanation": [
    "Thin sheet-like structures",
    "Moderate fragmentation",
    "Lower material thickness"
  ]
}
```

## Development Notes

- Model is loaded once at startup for performance
- All image processing is standardized to match training format
- Error handling provides clear industrial guidance
- CORS enabled for React frontend on localhost:3000

## Troubleshooting

1. **Model not found**: Ensure `scrap_classifier.h5` is in the `ml/` directory
2. **Import errors**: Verify all dependencies are installed
3. **CORS issues**: Check frontend URL matches allowed origins
4. **Memory issues**: Monitor TensorFlow memory usage with large images
