/**
 * Image Uploader Component
 * -------------------------
 * 
 * This component handles image upload functionality for the steel scrap classifier.
 * It provides a clean industrial interface for selecting and previewing images.
 * 
 * Design considerations:
 * - Drag and drop support for industrial tablets
 * - File type validation (images only)
 * - Image preview for operator verification
 * - Loading states during upload
 * - Clear error messaging
 * 
 * Why this approach:
 * - Industrial environments need simple, robust interfaces
 * - Visual preview prevents wrong image uploads
 * - Clear feedback reduces operator errors
 * - Responsive design works on tablets and desktops
 */

import React, { useState, useRef } from 'react';
import { Upload, Image, AlertCircle, X } from 'lucide-react';

const ImageUploader = ({ onImageSelect, isUploading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  /**
   * Validate uploaded file
   * @param {File} file - The file to validate
   * @returns {boolean} True if file is valid
   */
  const validateFile = (file) => {
    // Check if file is an image
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPEG, PNG, etc.)');
      return false;
    }

    // Check file size (max 10MB for industrial cameras)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      setError('Image size must be less than 10MB');
      return false;
    }

    setError('');
    return true;
  };

  /**
   * Handle file selection from input or drag-drop
   * @param {File} file - The selected file
   */
  const handleFile = (file) => {
    if (validateFile(file)) {
      setSelectedImage(file);
      setError('');
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageSelect({
          file: file,
          preview: e.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Handle drag events
   */
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  /**
   * Handle file drop
   */
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  /**
   * Handle file input change
   */
  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  /**
   * Clear selected image
   */
  const clearImage = () => {
    setSelectedImage(null);
    setError('');
    onImageSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400 bg-gray-50'
        } ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="hidden"
          disabled={isUploading}
        />

        {/* Upload Content */}
        <div className="space-y-4">
          {/* Upload Icon */}
          <div className="flex justify-center">
            <Upload className="w-12 h-12 text-gray-400" />
          </div>

          {/* Upload Text */}
          <div>
            <p className="text-lg font-medium text-gray-700">
              {isUploading ? 'Processing...' : 'Upload Steel Scrap Image'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Drag and drop or click to select
            </p>
          </div>

          {/* Upload Button */}
          {!isUploading && (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Choose Image
            </button>
          )}

          {/* Supported Formats */}
          <p className="text-xs text-gray-400">
            Supports: JPEG, PNG, WebP (Max 10MB)
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Image Preview */}
      {selectedImage && !isUploading && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-medium text-gray-700 flex items-center space-x-2">
              <Image className="w-5 h-5" />
              <span>Image Preview</span>
            </h3>
            <button
              onClick={clearImage}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Remove image"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="border rounded-lg overflow-hidden bg-gray-100">
            <img
              src={URL.createObjectURL(selectedImage)}
              alt="Steel scrap preview"
              className="w-full h-64 object-contain"
            />
          </div>
          
          <div className="mt-2 text-sm text-gray-600">
            <p>File: {selectedImage.name}</p>
            <p>Size: {(selectedImage.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
