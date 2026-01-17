# Machine Learning Artifacts

This folder contains the core ML components for the steel scrap classification system.

## 📁 Folder Contents

- **scrap_classifier.h5** - Trained TensorFlow model (YOU will add this)
- **training_notebook.ipynb** - Model training documentation (YOU will add this)
- **model_notes.md** - Model specifications and requirements

## ⚙️ Model Requirements

### Input Specifications
- **Image Size**: 224 × 224 pixels
- **Color Format**: RGB
- **Normalization**: Pixel values divided by 255.0 (range 0-1)

### Output Classes
The model must output probabilities for these classes in this exact order:

1. **heavy_steel** - Dense, thick steel components
2. **light_steel** - Thin sheet steel, light gauge
3. **shredded_steel** - Pre-processed fragmented steel

### Expected Output Format
```python
# Raw model output example
[0.41, 0.45, 0.13]  # Probabilities for [heavy_steel, light_steel, shredded_steel]

# After softmax processing
{
  "heavy_steel": 0.41,
  "light_steel": 0.45, 
  "shredded_steel": 0.13
}
```

## 🔧 Integration Notes

### Backend Integration
- The backend loads `scrap_classifier.h5` once at startup
- Model path: `ml/scrap_classifier.h5`
- No retraining or model modification during runtime
- Inference only - no learning or adaptation

### Performance Considerations
- Model loading happens once to optimize performance
- Image preprocessing matches training conditions
- Batch size of 1 for real-time classification
- Memory usage optimized for industrial deployment

## 📋 What You Need to Add

### 1. Model File
```bash
# Place your trained model here
cp /path/to/your/scrap_classifier.h5 ml/
```

### 2. Training Documentation
```bash
# Add your training notebook
cp /path/to/your/training_notebook.ipynb ml/
```

### 3. Update Model Notes
Edit `model_notes.md` with your specific:
- Training dataset details
- Model architecture summary
- Performance metrics
- Training parameters

## ⚠️ Important Constraints

- **DO NOT** modify model architecture after training
- **DO NOT** retrain model during deployment
- **DO NOT** change class order or names
- **DO NOT** alter input preprocessing requirements

The system is designed for inference only with your pre-trained model.
