"""
Image Utilities Module
----------------------

This module provides utility functions for image processing and validation.
These functions ensure consistent image preprocessing before model inference.

Why standardize image processing:
- Model was trained on specific image format (224x224 RGB)
- Consistent preprocessing ensures accurate predictions
- Handles various input formats (JPEG, PNG, etc.)
- Validates image integrity before processing
"""

import numpy as np
from PIL import Image
import io
from typing import Tuple, Union

def preprocess_image(image_data: bytes) -> np.ndarray:
    """
    Preprocess uploaded image for model inference.
    
    Args:
        image_data: Raw image bytes from file upload
        
    Returns:
        Preprocessed image array ready for model prediction
        Shape: (1, 224, 224, 3) - batch of 1 image
        
    Raises:
        ValueError: If image cannot be processed
    """
    try:
        # Open image from bytes
        image = Image.open(io.BytesIO(image_data))
        
        # Convert to RGB if not already (handles grayscale, RGBA, etc.)
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize to model's expected input size (224x224)
        # Using LANCZOS for high-quality downscaling
        image = image.resize((224, 224), Image.Resampling.LANCZOS)
        
        # Convert to numpy array and normalize to 0-1 range
        # Model was trained with pixel values divided by 255.0
        image_array = np.array(image, dtype=np.float32) / 255.0
        
        # Add batch dimension (model expects batch of images)
        # Shape changes from (224, 224, 3) to (1, 224, 224, 3)
        image_array = np.expand_dims(image_array, axis=0)
        
        return image_array
        
    except Exception as e:
        raise ValueError(f"Failed to preprocess image: {str(e)}")

def validate_image(image_data: bytes) -> bool:
    """
    Validate that the uploaded file is a valid image.
    
    Args:
        image_data: Raw image bytes
        
    Returns:
        True if valid image, False otherwise
    """
    try:
        # Try to open the image - will raise exception if invalid
        Image.open(io.BytesIO(image_data))
        return True
    except:
        return False

def get_image_info(image_data: bytes) -> dict:
    """
    Get basic information about the uploaded image.
    
    Args:
        image_data: Raw image bytes
        
    Returns:
        Dictionary with image information
    """
    try:
        image = Image.open(io.BytesIO(image_data))
        return {
            "format": image.format,
            "mode": image.mode,
            "size": image.size,
            "file_size": len(image_data)
        }
    except:
        return {"error": "Invalid image format"}
