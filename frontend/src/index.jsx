/**
 * React Application Entry Point
 * -----------------------------
 * 
 * This file renders the main React application into the DOM.
 * It sets up the root element and applies global styles.
 * 
 * Why this structure:
 * - Standard React 18 rendering pattern
 * - Clean separation of concerns
 * - Easy to configure for different environments
 * - Consistent with React best practices
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Get the root DOM element
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the application
root.render(<App />);
