"""
Model Loading Module
--------------------

This module handles loading the TensorFlow/Keras model for steel scrap classification.
The model is loaded once at startup to optimize performance and avoid repeated loading.

Why load once at startup:
- Model loading is computationally expensive
- Avoids memory leaks from repeated loading
- Ensures consistent inference across requests
- Reduces response time for predictions

The model expects 224x224 RGB images normalized to 0-1 range.
"""

import tensorflow as tf
import numpy as np
from typing import Optional
import os
import warnings

# Suppress TensorFlow warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)
warnings.filterwarnings("ignore", category=UserWarning)

# Global model variable - loaded once at startup
_model: Optional[tf.keras.Model] = None

# Class names in the exact order the model was trained on
# This order is critical for correct probability mapping
CLASS_NAMES = [
    "heavy_steel",
    "light_steel", 
    "shredded_steel"
]

def load_model(model_path: str = "../ml/scrap_classifier.h5") -> tf.keras.Model:
    """
    Load the steel scrap classification model.
    
    Args:
        model_path: Path to the .h5 model file
        
    Returns:
        Loaded TensorFlow/Keras model
        
    Raises:
        FileNotFoundError: If model file doesn't exist
        ValueError: If model file is invalid
    """
    global _model
    
    if _model is not None:
        return _model
    
    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model file not found: {model_path}")
    
    try:
        # Try loading with compatibility mode
        tf.keras.backend.clear_session()
        
        # First attempt: standard loading
        _model = tf.keras.models.load_model(model_path, compile=False)
        print(f"✅ Model loaded successfully from {model_path}")
        return _model
        
    except Exception as e:
        # Second attempt: with custom object scope
        try:
            print(f"⚠️ First loading method failed: {str(e)}")
            print("🔄 Trying compatibility mode...")
            
            with tf.keras.utils.custom_object_scope({}):
                _model = tf.keras.models.load_model(model_path, compile=False)
            
            print(f"✅ Model loaded successfully using compatibility mode")
            return _model
            
        except Exception as e2:
            # Third attempt: using legacy loading
            try:
                print(f"⚠️ Compatibility mode failed: {str(e2)}")
                print("🔄 Trying legacy loading...")
                
                # Disable oneDNN optimizations that might cause issues
                os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'
                
                _model = tf.keras.models.load_model(model_path, compile=False)
                print(f"✅ Model loaded successfully using legacy mode")
                return _model
                
            except Exception as e3:
                raise ValueError(f"Failed to load model with all methods. Last error: {str(e3)}")

def get_model() -> tf.keras.Model:
    """
    Get the loaded model instance.
    
    Returns:
        The loaded TensorFlow model
        
    Raises:
        RuntimeError: If model hasn't been loaded yet
    """
    if _model is None:
        raise RuntimeError("Model not loaded. Call load_model() first.")
    return _model

def get_class_names() -> list:
    """
    Get the class names in the correct order.
    
    Returns:
        List of class names
    """
    return CLASS_NAMES.copy()
