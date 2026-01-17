/**
 * API Service Module
 * ------------------
 * 
 * This module handles communication with the FastAPI backend.
 * It provides a clean interface for making HTTP requests to the classification API.
 * 
 * Why separate API logic:
 * - Centralized HTTP request handling
 * - Consistent error handling across components
 * - Easy to modify API endpoints
 * - Reusable request/response processing
 * 
 * The service handles:
 * - Image upload to /predict endpoint
 * - Error response formatting
 * - Request/response transformation
 */

import axios from 'axios';

// Base URL for API requests
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 second timeout for image processing
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Upload image for steel scrap classification
 * 
 * @param {File} imageFile - The image file to classify
 * @returns {Promise<Object>} Classification result with decision support
 * @throws {Error} When upload fails or server returns error
 */
export const classifyImage = async (imageFile) => {
  try {
    // Create FormData for file upload
    const formData = new FormData();
    formData.append('file', imageFile);

    // Make POST request to /predict endpoint
    const response = await apiClient.post('/predict', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      const errorMessage = error.response.data?.detail || error.response.data?.error || 'Classification failed';
      throw new Error(errorMessage);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('No response from server. Please check your connection.');
    } else {
      // Request setup error
      throw new Error('Failed to upload image. Please try again.');
    }
  }
};

/**
 * Check API health status
 * 
 * @returns {Promise<Object>} Health status information
 */
export const checkHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Unable to connect to classification service.');
  }
};

/**
 * Get API information
 * 
 * @returns {Promise<Object>} API metadata
 */
export const getApiInfo = async () => {
  try {
    const response = await apiClient.get('/');
    return response.data;
  } catch (error) {
    throw new Error('Unable to fetch API information.');
  }
};

export default {
  classifyImage,
  checkHealth,
  getApiInfo,
};
