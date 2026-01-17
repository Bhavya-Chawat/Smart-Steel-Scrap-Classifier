# Steel Scrap Classification Frontend

React frontend for industrial steel scrap classification with decision support.

## Overview

This React application provides a clean, industrial dashboard interface for steel scrap classification. It connects to the FastAPI backend to classify images and displays comprehensive decision-support information for operators.

## Features

- **Image Upload**: Drag-and-drop or click-to-upload interface
- **Real-time Classification**: Instant AI-powered steel scrap classification
- **Decision Support**: Confidence levels, risk assessment, and recommended actions
- **Probability Visualization**: Interactive bar chart showing class probabilities
- **Industrial Design**: Clean, professional interface optimized for factory environments
- **Responsive Design**: Works on tablets and desktop computers
- **Error Handling**: Clear error messages and recovery options

## Architecture

```
React Frontend
     │
     │  HTTP API calls
     ▼
FastAPI Backend
     │
     │  TensorFlow Inference
     ▼
ML Model (.h5)
```

## Technology Stack

- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Data visualization for probability charts
- **Lucide React**: Modern icon library
- **Axios**: HTTP client for API communication

## Installation

1. Install Node.js dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open http://localhost:3000 in your browser

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` directory.

## Environment Configuration

Create a `.env` file in the root directory (optional):

```
REACT_APP_API_URL=http://localhost:8000
```

## Component Structure

### Core Components

- **App.jsx**: Main application component with state management
- **ImageUploader.jsx**: File upload with drag-and-drop support
- **ResultCard.jsx**: Displays classification results and decision support
- **ProbabilityChart.jsx**: Interactive probability distribution chart

### Services

- **api.js**: HTTP client for backend communication

## User Workflow

1. **Upload Image**: User uploads steel scrap image via drag-and-drop or file selection
2. **Processing**: Image is sent to backend for AI classification
3. **Results Display**: System shows:
   - Predicted scrap class
   - Confidence score and level
   - Risk assessment
   - Recommended industrial action
   - Probability distribution chart
   - Detailed explanation in mechanical terms

## Design Philosophy

### Industrial Focus
- Clean, professional interface suitable for factory environments
- High contrast for readability in various lighting conditions
- Large touch targets for tablet use
- Minimal animations to reduce distractions

### Decision Support
- Not full automation - human operators remain in control
- Clear risk indicators (green/yellow/red)
- Confidence thresholds trigger safety protocols
- Mechanical engineering terminology in explanations

### Safety Considerations
- Low confidence predictions always require manual inspection
- Clear visual warnings for uncertain classifications
- Error recovery mechanisms
- Accessible design for diverse operators

## API Integration

The frontend communicates with the backend via REST API:

- **POST /predict**: Classify uploaded image
- **GET /health**: Check service status
- **GET /**: Get API information

Error handling includes:
- Network connectivity issues
- Invalid file formats
- Server processing errors
- Model availability problems

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development Notes

- Uses React 18 with concurrent features
- Tailwind CSS for consistent styling
- Component-based architecture for maintainability
- Comprehensive error handling
- Responsive design for various screen sizes

## Troubleshooting

1. **CORS errors**: Ensure backend is running and allows frontend origin
2. **Upload failures**: Check file size and format restrictions
3. **API errors**: Verify backend service is running and model is loaded
4. **Display issues**: Clear browser cache and refresh

## Performance Considerations

- Image preview optimization
- Efficient state management
- Minimal re-renders
- Optimized bundle size
- Lazy loading of components
