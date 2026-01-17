"""
Inference Module
---------------

This module handles the core prediction logic for steel scrap classification.
It processes images through the loaded model and returns raw predictions.

Why separate inference from decision logic:
- Clean separation of concerns
- Easier testing of model predictions
- Allows different decision-making strategies
- Maintains model output integrity

The inference process:
1. Preprocess image to match training format
2. Run model prediction
3. Convert raw outputs to probability distributions
4. Return structured prediction data
"""

import numpy as np
import tensorflow as tf
from typing import Dict, List, Tuple
from .model import get_model, get_class_names
from .utils import preprocess_image

def run_inference(image_data: bytes) -> Dict:
    """
    Run model inference on uploaded image.
    
    Args:
        image_data: Raw image bytes from upload
        
    Returns:
        Dictionary containing:
        - predicted_class: Most likely class name
        - probabilities: Dict of class -> probability
        - raw_predictions: Raw model outputs
        
    Raises:
        RuntimeError: If model is not loaded
        ValueError: If image processing fails
    """
    try:
        # Get the loaded model
        model = get_model()
        class_names = get_class_names()
        
        # Preprocess image to match model's expected input format
        processed_image = preprocess_image(image_data)
        
        # Run model prediction
        # Model outputs raw logits or softmax probabilities
        raw_predictions = model.predict(processed_image, verbose=0)
        
        # Convert to probabilities using softmax if needed
        # (Most classification models already output softmax)
        probabilities = tf.nn.softmax(raw_predictions[0]).numpy()
        
        # Create probability dictionary with class names
        prob_dict = {}
        for i, class_name in enumerate(class_names):
            prob_dict[class_name] = float(probabilities[i])
        
        # Find predicted class (highest probability)
        predicted_class = class_names[np.argmax(probabilities)]
        
        return {
            "predicted_class": predicted_class,
            "probabilities": prob_dict,
            "raw_predictions": raw_predictions[0].tolist()
        }
        
    except Exception as e:
        raise ValueError(f"Inference failed: {str(e)}")

def get_top_predictions(probabilities: Dict[str, float], top_k: int = 3) -> List[Tuple[str, float]]:
    """
    Get top-k predictions sorted by probability.
    
    Args:
        probabilities: Dictionary of class -> probability
        top_k: Number of top predictions to return
        
    Returns:
        List of (class_name, probability) tuples sorted by probability
    """
    # Sort by probability in descending order
    sorted_predictions = sorted(
        probabilities.items(), 
        key=lambda x: x[1], 
        reverse=True
    )
    
    return sorted_predictions[:top_k]
