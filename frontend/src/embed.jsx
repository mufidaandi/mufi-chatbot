/**
 * Embeddable entry point for the chat bubble
 * This creates a self-contained widget that can be embedded on any site
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import ChatBubble from './components/ChatBubble';
import './index.css';

// Create a container for the chatbot
const container = document.createElement('div');
container.id = 'mufi-chatbot-root';
document.body.appendChild(container);

// Render the chat bubble
ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <ChatBubble />
  </React.StrictMode>
);
