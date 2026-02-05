const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002';

/**
 * Send a chat message to the API
 * @param {string} message - User's message
 * @param {Array} history - Chat history
 * @returns {Promise<{success: boolean, response?: string, error?: string}>}
 */
export async function sendMessage(message, history = []) {
  try {
    const response = await fetch(`${API_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, history }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: 'Unable to connect. Please check your connection and try again.',
    };
  }
}

/**
 * Get suggested questions from the API
 * @returns {Promise<{success: boolean, suggestions?: string[], error?: string}>}
 */
export async function getSuggestions() {
  try {
    const response = await fetch(`${API_URL}/api/chat/suggestions`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      suggestions: [
        "What's your tech stack?",
        "Tell me about your experience",
        "What projects have you built?",
      ],
    };
  }
}
