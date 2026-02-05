import express from 'express';
import { getChatResponse } from '../services/geminiService.js';
import { suggestedQuestions } from '../context/mufidaContext.js';

const router = express.Router();

/**
 * POST /api/chat
 * Send a message and get AI response
 */
router.post('/', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    // Validate message
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Message is required',
      });
    }

    // Limit message length
    if (message.length > 1000) {
      return res.status(400).json({
        success: false,
        error: 'Message too long. Please keep it under 1000 characters.',
      });
    }

    // Limit history to prevent token overflow
    const trimmedHistory = history.slice(-10); // Keep last 10 messages

    // Get AI response
    const result = await getChatResponse(message, trimmedHistory);

    if (result.success) {
      return res.json({
        success: true,
        response: result.response,
      });
    } else {
      return res.status(500).json({
        success: false,
        error: result.error,
      });
    }
  } catch (error) {
    console.error('Chat route error:', error);
    return res.status(500).json({
      success: false,
      error: 'Something went wrong. Please try again!',
    });
  }
});

/**
 * GET /api/chat/suggestions
 * Get suggested questions for the chatbot
 */
router.get('/suggestions', (req, res) => {
  res.json({
    success: true,
    suggestions: suggestedQuestions,
  });
});

export default router;
