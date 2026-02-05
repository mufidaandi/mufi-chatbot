import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import { generateSystemPrompt } from '../context/mufidaContext.js';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Use Gemini 2.5 Flash - best for price-performance, free tier friendly
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.5-flash-lite',
  generationConfig: {
    maxOutputTokens: 500, // Keep responses concise
    temperature: 0.7, // Balanced creativity
  },
});

/**
 * Send a message to Gemini and get a response
 * @param {string} userMessage - The user's message
 * @param {Array} chatHistory - Previous messages in the conversation
 * @returns {Promise<{success: boolean, response?: string, error?: string}>}
 */
export async function getChatResponse(userMessage, chatHistory = []) {
  try {
    const systemPrompt = generateSystemPrompt();
    
    // Build conversation history for context
    const historyFormatted = chatHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    // Start a chat session with history
    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: `System context (not a user message, just context for you): ${systemPrompt}` }],
        },
        {
          role: 'model', 
          parts: [{ text: "Got it! I'm ready to help visitors learn about Mufi. I'll be friendly, professional, and helpful while keeping her personal information secure. How can I help? 😊" }],
        },
        ...historyFormatted,
      ],
    });

    // Send the user's message
    const result = await chat.sendMessage(userMessage);
    const response = result.response.text();

    return {
      success: true,
      response: response,
    };
  } catch (error) {
    console.error('Gemini API error:', error);
    
    // Handle specific error types
    if (error.message?.includes('API_KEY')) {
      return {
        success: false,
        error: 'API configuration error. Please try again later.',
      };
    }
    
    if (error.message?.includes('quota')) {
      return {
        success: false,
        error: "I'm taking a quick break! Please try again in a moment. 🙏",
      };
    }

    return {
      success: false,
      error: "Oops! I had trouble processing that. Please try again!",
    };
  }
}
