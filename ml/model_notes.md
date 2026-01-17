# Model Specifications and Notes

## 🤖 Model Overview

This document outlines the specifications and requirements for the steel scrap classification model used in this industrial decision-support system.

## 📊 Model Architecture

### Input Layer
- **Shape**: (224, 224, 3) - Height, Width, RGB channels
- **Data Type**: float32
- **Value Range**: 0.0 to 1.0 (normalized pixels)

### Output Layer
- **Shape**: (3,) - Three class probabilities
- **Activation**: Softmax (probabilities sum to 1.0)
- **Classes**: heavy_steel, light_steel, shredded_steel

## 🎯 Classification Classes

### 1. Heavy Steel
- **Description**: Dense, thick steel components
- **Examples**: Beams, thick plates, structural components
- **Industrial Handling**: Requires heavy-duty equipment
- **Processing Route**: Heavy steel processing line

### 2. Light Steel  
- **Description**: Thin sheet steel and light gauge materials
- **Examples**: Sheet metal, thin plates, light frames
- **Industrial Handling**: Light-duty equipment sufficient
- **Processing Route**: Light steel processing line

### 3. Shredded Steel
- **Description**: Pre-processed fragmented steel
- **Examples**: Shredded scrap, small fragments
- **Industrial Handling**: Ready for melting/recycling
- **Processing Route**: Direct to collection bin

## 🔧 Technical Requirements

### Training Data Characteristics
- **Image Sources**: Industrial cameras, controlled lighting
- **Background**: Consistent, neutral backgrounds recommended
- **Variation**: Multiple angles, lighting conditions, surface states
- **Balance**: Balanced dataset across all three classes

### Performance Metrics
- **Target Accuracy**: >85% on validation set
- **Confidence Calibration**: Well-calibrated probabilities
- **Inference Time**: <1 second per image
- **Memory Usage**: <500MB model size

### Model Constraints
- **File Format**: TensorFlow/Keras .h5
- **TensorFlow Version**: 2.x compatible
- **Dependencies**: Standard TensorFlow layers only
- **Custom Layers**: Avoid unless absolutely necessary

## 📈 Expected Behavior

### High Confidence Predictions (≥0.90)
- Clear, distinctive features
- Good lighting and image quality
- Typical scrap examples
- Safe for automated routing

### Medium Confidence Predictions (0.70-0.89)
- Some ambiguity in features
- Moderate image quality
- Unusual but recognizable examples
- Requires operator verification

### Low Confidence Predictions (<0.70)
- Poor image quality or lighting
- Mixed or ambiguous features
- Out-of-distribution examples
- **MUST** trigger manual inspection

## 🚨 Model Limitations

### Environmental Factors
- **Lighting**: Poor lighting affects accuracy
- **Background**: Cluttered backgrounds reduce performance
- **Camera Angle**: Extreme angles may confuse model
- **Surface Condition**: Rust, oil, dirt may impact classification

### Material Variations
- **Alloys**: Different steel alloys may look similar
- **Coatings**: Paint, coatings may obscure features
- **Damage**: Bent, damaged pieces may be hard to classify
- **Mixed Materials**: Attached non-steel components cause confusion

### Operational Constraints
- **Real-time Only**: No online learning or adaptation
- **Fixed Classes**: Cannot classify outside trained categories
- **Image Quality**: Requires minimum image quality standards
- **Single Object**: Works best with single dominant object

## 📝 Implementation Notes

### Preprocessing Requirements
```python
# Required preprocessing pipeline
1. Resize image to 224x224 pixels
2. Convert to RGB (if grayscale or RGBA)
3. Normalize pixel values: pixel / 255.0
4. Add batch dimension: (1, 224, 224, 3)
```

### Post-processing Requirements
```python
# Required post-processing
1. Apply softmax to model outputs
2. Map probabilities to class names
3. Calculate confidence score (max probability)
4. Determine risk level based on confidence
```

## 🔍 Quality Assurance

### Validation Checklist
- [ ] Model loads without errors
- [ ] Input shape matches requirements
- [ ] Output probabilities sum to 1.0
- [ ] Class order is correct
- [ ] Performance meets targets
- [ ] Confidence levels are calibrated

### Testing Scenarios
- **Ideal Conditions**: Clear images, good lighting
- **Challenging Conditions**: Poor lighting, cluttered backgrounds
- **Edge Cases**: Damaged materials, mixed items
- **Empty Images**: No steel present (should show low confidence)

## 📚 Training Documentation

Refer to `training_notebook.ipynb` for:
- Detailed training process
- Dataset preparation steps
- Model architecture diagram
- Training curves and metrics
- Hyperparameter choices

## ⚙️ Deployment Notes

### Model Loading
- Load once at application startup
- Keep in memory for fast inference
- Handle loading errors gracefully
- Log successful model loading

### Inference Pipeline
- Validate input image format
- Apply exact preprocessing from training
- Run model prediction
- Format output for decision logic
- Handle errors appropriately

---

**Note**: This model is a tool to assist human operators, not replace them. Always verify critical decisions manually.
