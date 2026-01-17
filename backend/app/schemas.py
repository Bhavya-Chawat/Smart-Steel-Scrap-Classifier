"""
Pydantic Schemas Module
-----------------------

This module defines the data models and response schemas for the API.
Using Pydantic ensures automatic validation and serialization.

Why use Pydantic schemas:
- Automatic request/response validation
- Clear API documentation
- Type safety and IDE support
- Consistent data structure across endpoints

These schemas define the contract between frontend and backend,
ensuring reliable data exchange and preventing runtime errors.
"""

from pydantic import BaseModel, Field
from typing import Dict, List, Optional

class PredictionRequest(BaseModel):
    """
    Schema for prediction request validation.
    Currently empty since we use file upload, but kept for future extensions.
    """
    pass

class ProbabilityResponse(BaseModel):
    """
    Schema for probability distribution in response.
    """
    heavy_steel: float = Field(..., ge=0, le=1, description="Probability of heavy steel")
    light_steel: float = Field(..., ge=0, le=1, description="Probability of light steel")
    shredded_steel: float = Field(..., ge=0, le=1, description="Probability of shredded steel")

class PredictionResponse(BaseModel):
    """
    Complete prediction response schema with decision support.
    
    This schema represents the full decision support output that
    helps industrial operators make informed sorting decisions.
    """
    predicted_class: str = Field(..., description="Most likely steel scrap class")
    confidence_score: float = Field(..., ge=0, le=1, description="Highest probability score")
    confidence_level: str = Field(..., description="Confidence level: HIGH/MEDIUM/LOW")
    risk_level: str = Field(..., description="Risk assessment for automation")
    recommended_action: str = Field(..., description="Recommended industrial action")
    probabilities: ProbabilityResponse = Field(..., description="Full probability distribution")
    explanation: List[str] = Field(..., description="Human-readable explanation")

class ErrorResponse(BaseModel):
    """
    Schema for error responses.
    """
    error: str = Field(..., description="Error message")
    detail: Optional[str] = Field(None, description="Additional error details")

class HealthResponse(BaseModel):
    """
    Schema for health check endpoint.
    """
    status: str = Field(..., description="Service health status")
    model_loaded: bool = Field(..., description="Whether ML model is loaded")
    message: str = Field(..., description="Additional status information")
