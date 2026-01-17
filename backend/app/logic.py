"""
Decision Support Logic Module
----------------------------

This module implements the decision-making logic for steel scrap classification.
It converts model probabilities into actionable industrial recommendations.

Why this decision support approach:
- Industrial automation requires safety margins
- Low confidence indicates potential model uncertainty
- Manual inspection prevents costly misclassification
- Provides clear risk assessment for operators

Confidence Thresholds:
- HIGH (≥0.90): Model is very confident, low risk of error
- MEDIUM (≥0.70): Model is reasonably confident, moderate risk
- LOW (<0.70): Model is uncertain, high risk - requires human oversight

Risk Assessment Logic:
- High confidence = Low risk (automated processing safe)
- Medium confidence = Moderate risk (automated with monitoring)
- Low confidence = High risk (manual inspection required)

This is NOT full automation - it's decision support for human operators.
"""

from typing import Dict, List, Tuple
from enum import Enum

class ConfidenceLevel(Enum):
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"

class RiskLevel(Enum):
    LOW = "LOW RISK"
    MODERATE = "MODERATE RISK"
    HIGH = "HIGH RISK – Manual Inspection Required"

def calculate_confidence_level(probabilities: Dict[str, float]) -> Tuple[float, ConfidenceLevel]:
    """
    Calculate confidence level based on highest probability.
    
    Args:
        probabilities: Dictionary of class -> probability
        
    Returns:
        Tuple of (confidence_score, confidence_level)
    """
    # Get the highest probability (model's most confident prediction)
    confidence_score = max(probabilities.values())
    
    # Determine confidence level based on industrial safety thresholds
    if confidence_score >= 0.90:
        confidence_level = ConfidenceLevel.HIGH
    elif confidence_score >= 0.70:
        confidence_level = ConfidenceLevel.MEDIUM
    else:
        confidence_level = ConfidenceLevel.LOW
    
    return confidence_score, confidence_level

def assess_risk_level(confidence_level: ConfidenceLevel) -> RiskLevel:
    """
    Assess risk level based on confidence.
    
    Args:
        confidence_level: The calculated confidence level
        
    Returns:
        Risk level enum value
    """
    # Risk assessment logic for industrial safety
    if confidence_level == ConfidenceLevel.HIGH:
        return RiskLevel.LOW
    elif confidence_level == ConfidenceLevel.MEDIUM:
        return RiskLevel.MODERATE
    else:
        return RiskLevel.HIGH

def get_recommended_action(confidence_level: ConfidenceLevel, predicted_class: str) -> str:
    """
    Generate recommended action based on confidence and prediction.
    
    Args:
        confidence_level: The calculated confidence level
        predicted_class: The model's predicted class
        
    Returns:
        Human-readable recommended action
    """
    # Low confidence always requires manual inspection regardless of prediction
    if confidence_level == ConfidenceLevel.LOW:
        return "Send to manual sorting line"
    
    # High/medium confidence can use automated routing
    class_actions = {
        "heavy_steel": "Route to heavy steel processing bin",
        "light_steel": "Route to light steel processing bin", 
        "shredded_steel": "Route to shredded steel collection"
    }
    
    return class_actions.get(predicted_class, "Route to general sorting area")

def generate_explanation(predicted_class: str, probabilities: Dict[str, float]) -> List[str]:
    """
    Generate human-readable explanation for mechanical engineers.
    
    Args:
        predicted_class: The model's predicted class
        probabilities: Dictionary of class -> probability
        
    Returns:
        List of explanation points in mechanical engineering terms
    """
    explanations = {
        "heavy_steel": [
            "Dense solid structures observed",
            "High material thickness detected", 
            "Minimal fragmentation patterns",
            "Suitable for heavy-duty processing"
        ],
        "light_steel": [
            "Thin sheet-like structures",
            "Moderate fragmentation", 
            "Lower material thickness",
            "Requires light-duty handling"
        ],
        "shredded_steel": [
            "Highly fragmented material",
            "Irregular particle shapes",
            "Mixed size distribution",
            "Ready for melting/recycling"
        ]
    }
    
    base_explanation = explanations.get(predicted_class, ["Unknown steel scrap type"])
    
    # Add confidence context
    confidence_score = max(probabilities.values())
    if confidence_score < 0.70:
        base_explanation.append("⚠️ Low confidence - verify manually")
    
    return base_explanation

def create_decision_support_output(prediction_data: Dict) -> Dict:
    """
    Create complete decision support output from raw prediction.
    
    Args:
        prediction_data: Raw output from inference module
        
    Returns:
        Complete decision support response
    """
    predicted_class = prediction_data["predicted_class"]
    probabilities = prediction_data["probabilities"]
    
    # Calculate confidence and risk
    confidence_score, confidence_level = calculate_confidence_level(probabilities)
    risk_level = assess_risk_level(confidence_level)
    
    # Generate recommendations
    recommended_action = get_recommended_action(confidence_level, predicted_class)
    explanation = generate_explanation(predicted_class, probabilities)
    
    return {
        "predicted_class": predicted_class,
        "confidence_score": round(confidence_score, 3),
        "confidence_level": confidence_level.value,
        "risk_level": risk_level.value,
        "recommended_action": recommended_action,
        "probabilities": {k: round(v, 3) for k, v in probabilities.items()},
        "explanation": explanation
    }
