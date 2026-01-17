# Steel Scrap Classifier

An AI-powered steel scrap classification system with industrial decision support capabilities.

## System Overview

This is an **industrial decision-support system** for steel scrap classification, not a simple classifier. It helps mechanical engineering faculty and industrial automation professionals make informed sorting decisions using AI-powered analysis.

### Key Features

- **AI-Powered Classification**: Advanced machine learning model for accurate steel scrap type identification
- **Decision Support**: Provides confidence levels, risk assessment, and actionable recommendations
- **Safety-First Design**: Low confidence predictions trigger manual inspection requirements
- **Industrial Interface**: Clean, professional dashboard suitable for factory environments
- **Real-time Processing**: Fast image analysis with visual feedback
- **Probability Distribution**: Detailed confidence scores across all material types

## Architecture

```
Smart Steel Scrap Classifier/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   ├── App.jsx         # Main application component
│   │   └── index.jsx       # Application entry point
│   ├── public/             # Static assets
│   ├── package.json        # Dependencies and scripts
│   └── vite.config.js     # Build configuration
├── backend/                # FastAPI backend (Python)
├── model/                 # ML model files
└── docs/                  # Project documentation
```

## Classification Categories

The system classifies steel scrap into:

1. **Carbon Steel**: Standard carbon steel varieties
2. **Stainless Steel**: Corrosion-resistant alloys
3. **Aluminum**: Lightweight non-ferrous metals
4. **Copper**: High-conductivity non-ferrous metals

## Confidence Levels

- **HIGH** (>80%): Reliable for automated processing
- **MEDIUM** (50-80%): Manual verification recommended
- **LOW** (<50%): Manual inspection required

## Risk Assessment

- **LOW**: Standard processing procedures apply
- **MODERATE**: Additional safety precautions needed
- **HIGH**: Special handling and expert supervision required

## Quick Start

### Prerequisites
- Node.js 16+ 
- Python 3.8+
- npm or yarn
- Modern web browser

### 1. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
# venv\Scripts\activate

# On macOS/Linux:
# source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend Setup

```bash
cd frontend

# Install Node.js dependencies
npm install

# Start React development server
npm run dev
```

### 3. Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

### Available Scripts

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

**Backend:**
- `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000` - Start development server
- `python -m app.main` - Run without hot reload
- `pytest` - Run backend tests

## Usage

1. **Upload Image**: Click or drag steel scrap image to upload area
2. **Classify**: Click "Classify Image" to process
3. **View Results**: Review classification details and recommendations
4. **Take Action**: Follow recommended processing guidelines

## API Integration

The frontend is designed to integrate with a backend API:

```javascript
// Example API call
const result = await fetch('/api/classify', {
  method: 'POST',
  body: formData
});
```

Expected response format:
```json
{
  "predicted_class": "carbon_steel",
  "confidence_score": 0.87,
  "confidence_level": "HIGH",
  "risk_level": "LOW",
  "recommended_action": "Proceed with standard recycling process",
  "explanation": [
    "High carbon content detected",
    "Surface oxidation indicates moderate exposure",
    "Density consistent with carbon steel grade",
    "No significant alloying elements present"
  ],
  "probabilities": {
    "carbon_steel": 0.87,
    "stainless_steel": 0.08,
    "aluminum": 0.03,
    "copper": 0.02
  }
}
```

## Development

### Component Architecture
- **App.jsx**: Main application with state management
- **Image Upload**: Drag-and-drop file handling with validation
- **Results Display**: Comprehensive result visualization
- **Error Handling**: User-friendly error messages

### Styling Approach
- **Inline Styles**: Eliminates CSS processing issues
- **Performance Optimized**: No external CSS dependencies
- **Maintainable**: Component-scoped style definitions

## Testing

### Frontend Testing
```bash
cd frontend
npm test
```

### Build Testing
```bash
cd frontend
npm run build
npm run preview
```

## Troubleshooting

### Common Issues
1. **Model not found**
   - Ensure model file is in correct directory
   - Check file permissions

2. **CORS errors**
   - Verify backend allows frontend origin (localhost:3000)
   - Check both services are running

3. **Import errors**
   - Install all dependencies: `npm install`
   - Check Node.js version compatibility

4. **Frontend build issues**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version

### Debug Mode
Enable detailed logging:

**Backend:**
```bash
uvicorn app.main:app --reload --log-level debug
```

**Frontend:**
```bash
DEBUG=true npm start
```

## Performance Considerations

- Model loaded once at startup for optimal performance
- Image processing optimized for 224×224 resolution
- Efficient state management in React frontend
- Minimal API calls with proper error handling
- Responsive design works on tablets and desktops

## Security Notes

- File upload validation prevents malicious uploads
- Image size limits (10MB max)
- CORS configuration for frontend access
- No sensitive data stored in application
- Input sanitization and validation

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
- Type hints for better code maintainability
- Error handling with user-friendly messages
- Component-based architecture for reusability

## 🤝 Contributing

1. Follow the existing code style and commenting patterns
2. Ensure all changes maintain the industrial decision-support focus
3. Test both frontend and backend changes thoroughly
4. Update documentation for any API changes

## 📄 License

This project is designed for educational and industrial research purposes.

---

**Important**: This system provides decision support, not full automation. Always verify critical sorting decisions manually, especially for low-confidence predictions.
