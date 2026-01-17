# System Architecture

## 🏗️ Architecture Overview

The steel scrap classification system follows a clean, modular architecture designed for reliability, safety, and industrial deployment.

```
React Frontend (Port 3000)
        │
        │ Image Upload
        ▼
FastAPI Backend (Port 8000)
        │
        │ Preprocessing
        ▼
ML Model (.h5 file)
        │
        │ Raw Probabilities
        ▼
Decision Logic Engine
        │
        │ Risk Assessment
        ▼
Safe Operator Output
```

## 🖥️ Frontend Architecture

### React Application Structure
```
frontend/src/
├── components/
│   ├── ImageUploader.jsx     # File upload with drag-drop
│   ├── ResultCard.jsx        # Results display
│   └── ProbabilityChart.jsx # Data visualization
├── services/
│   └── api.js               # HTTP client
├── App.jsx                  # Main application
└── index.js                 # Entry point
```

### Frontend Responsibilities

#### User Interface Management
- **Image Upload**: Drag-and-drop interface with validation
- **Image Preview**: Visual confirmation before classification
- **Results Display**: Clear presentation of classification results
- **Error Handling**: User-friendly error messages and recovery

#### Communication Layer
- **API Client**: HTTP requests to backend using Axios
- **Error Handling**: Network error detection and user notification
- **State Management**: React hooks for application state
- **Response Processing**: Transform API responses for UI display

#### User Experience
- **Loading States**: Visual feedback during processing
- **Progress Indicators**: Clear status updates
- **Responsive Design**: Works on tablets and desktop computers
- **Industrial Design**: Clean, professional interface

### Frontend Technology Stack
- **React 18**: Modern UI framework with hooks
- **Tailwind CSS**: Utility-first CSS styling
- **Recharts**: Data visualization for probability charts
- **Lucide React**: Modern icon library
- **Axios**: HTTP client for API communication

## ⚙️ Backend Architecture

### FastAPI Application Structure
```
backend/app/
├── main.py           # FastAPI app and endpoints
├── model.py          # Model loading and management
├── inference.py      # Core prediction logic
├── logic.py          # Decision support calculations
├── schemas.py        # Data validation models
└── utils.py          # Image processing utilities
```

### Backend Responsibilities

#### API Layer (main.py)
- **HTTP Endpoints**: RESTful API for frontend communication
- **Request Validation**: Input validation and error handling
- **CORS Configuration**: Cross-origin resource sharing setup
- **Documentation**: Automatic API documentation generation

#### Model Management (model.py)
- **Model Loading**: Load TensorFlow model once at startup
- **Class Definitions**: Maintain class name mappings
- **Error Handling**: Model loading failure management
- **Memory Management**: Efficient model instance handling

#### Inference Engine (inference.py)
- **Image Preprocessing**: Convert images to model format
- **Model Prediction**: Run TensorFlow inference
- **Probability Processing**: Convert raw outputs to probabilities
- **Result Formatting**: Structure prediction results

#### Decision Logic (logic.py)
- **Confidence Calculation**: Determine confidence levels
- **Risk Assessment**: Calculate risk based on confidence
- **Action Recommendations**: Generate industrial actions
- **Explanation Generation**: Create human-readable explanations

### Backend Technology Stack
- **FastAPI**: Modern, high-performance web framework
- **TensorFlow**: Machine learning inference engine
- **Pydantic**: Data validation and serialization
- **Pillow**: Image processing library
- **Uvicorn**: ASGI server for FastAPI

## 🧠 ML Model Integration

### Model Loading Strategy
```python
# Model loaded once at startup
model = load_model("ml/scrap_classifier.h5")

# Reused for all predictions
def predict(image):
    return model.predict(processed_image)
```

#### Why Load Once at Startup?
- **Performance**: Model loading is computationally expensive
- **Memory Efficiency**: Single model instance in memory
- **Consistency**: Same model state for all predictions
- **Reliability**: Avoid loading errors during operation

### Model Specifications
- **Input Format**: 224×224 RGB images, normalized 0-1
- **Output Format**: 3-class probability distribution
- **File Format**: TensorFlow/Keras .h5
- **Classes**: heavy_steel, light_steel, shredded_steel

## 🔄 Data Flow Architecture

### Request Processing Flow
```
1. User uploads image via React frontend
2. Frontend validates file format and size
3. Frontend sends image to FastAPI backend
4. Backend validates image integrity
5. Backend preprocesses image (resize, normalize)
6. Backend runs model inference
7. Backend applies decision logic
8. Backend returns structured results
9. Frontend displays results with visualizations
```

### Error Handling Flow
```
1. Frontend validates user input
2. Backend validates API requests
3. Model handles inference errors
4. Decision logic handles edge cases
5. Frontend displays user-friendly errors
6. System provides recovery options
```

## 🛡️ Safety Logic Architecture

### Confidence-Based Safety
```python
confidence = max(probabilities)

if confidence >= 0.90:
    risk_level = "LOW"
elif confidence >= 0.70:
    risk_level = "MODERATE"
else:
    risk_level = "HIGH"  # Manual inspection required
```

### Safety Layer Implementation
- **Input Validation**: File format and size checks
- **Model Validation**: Model loading and inference checks
- **Logic Validation**: Confidence threshold enforcement
- **Output Validation**: Safe recommendation generation

## 🔧 Component Interactions

### Frontend-Backend Communication
```
React Component
    ↓ HTTP POST /predict (multipart/form-data)
FastAPI Endpoint
    ↓ Image processing
Inference Module
    ↓ Raw probabilities
Decision Logic
    ↓ Structured results
React Display
```

### Internal Backend Flow
```
API Endpoint
    ↓ Request validation
Utils Module
    ↓ Image preprocessing
Inference Module
    ↓ Model prediction
Logic Module
    ↓ Decision support
API Response
```

## 📊 Performance Architecture

### Optimization Strategies
- **Model Caching**: Model loaded once, reused for all requests
- **Image Processing**: Efficient PIL-based preprocessing
- **Async Operations**: FastAPI async request handling
- **Memory Management**: Efficient resource cleanup

### Scalability Considerations
- **Horizontal Scaling**: Multiple backend instances possible
- **Load Balancing**: API gateway for request distribution
- **Caching Strategy**: Response caching for repeated requests
- **Monitoring**: Performance metrics and health checks

## 🔍 Monitoring and Maintenance

### Health Monitoring
- **API Health Check**: `/health` endpoint for service status
- **Model Status**: Model loading and inference capability
- **Error Tracking**: Comprehensive error logging
- **Performance Metrics**: Request timing and success rates

### Maintenance Architecture
- **Model Updates**: Hot-reload capability for model updates
- **Configuration**: Environment-based configuration
- **Logging**: Structured logging for debugging
- **Backup**: Model and configuration backup procedures

This architecture ensures reliable, safe, and maintainable operation of the steel scrap classification system in industrial environments.
