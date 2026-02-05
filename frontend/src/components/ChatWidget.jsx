import { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw } from 'lucide-react';
import Message from './Message';
import TypingIndicator from './TypingIndicator';
import SuggestedQuestions from './SuggestedQuestions';
import { sendMessage, getSuggestions } from '../lib/api';
import { saveChatHistory, loadChatHistory } from '../lib/utils';

const INITIAL_MESSAGE = {
  role: 'assistant',
  content: "Bonjour, hi there! 👋 I'm Mufi's AI assistant. Ask me anything about her skills, experience, or projects!",
};

export default function ChatWidget({ embedded = false }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Load chat history on mount
  useEffect(() => {
    const savedMessages = loadChatHistory();
    if (savedMessages.length > 0) {
      setMessages(savedMessages);
    } else {
      setMessages([INITIAL_MESSAGE]);
    }

    // Fetch suggestions
    getSuggestions().then((data) => {
      if (data.suggestions) {
        setSuggestions(data.suggestions);
      }
    });
  }, []);

  // Save chat history when messages change
  useEffect(() => {
    if (messages.length > 1) {
      saveChatHistory(messages);
    }
  }, [messages]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    // Add user message
    const userMessage = { role: 'user', content: trimmedInput };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    // Send to API
    const history = newMessages.slice(1).map(m => ({
      role: m.role,
      content: m.content,
    }));

    const response = await sendMessage(trimmedInput, history);

    if (response.success) {
      setMessages([...newMessages, { role: 'assistant', content: response.response }]);
    } else {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: response.error || "Oops! Something went wrong. Please try again! 🙏" 
      }]);
    }

    setIsLoading(false);
  };

  const handleSuggestionSelect = (question) => {
    setInput(question);
    inputRef.current?.focus();
    // Auto-submit after a brief delay
    setTimeout(() => {
      const form = inputRef.current?.form;
      if (form) {
        form.requestSubmit();
      }
    }, 100);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    sessionStorage.removeItem('mufi-chat-history');
  };

  const showSuggestions = messages.length <= 1 && suggestions.length > 0;

  return (
    <div className={`flex flex-col ${embedded ? 'h-full' : 'h-[600px] max-h-[80vh]'} bg-background rounded-2xl border border-border overflow-hidden`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center overflow-hidden">
            <img src="/chatbot-icon.svg" alt="Mufi's AI Assistant avatar" className="w-7 h-7 object-contain" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-sm">Mufi's Assistant</h3>
            <p className="text-xs text-muted-foreground font-mono">
              {isLoading ? 'Thinking...' : 'Online'}
            </p>
          </div>
        </div>
        
        {/* Reset button */}
        <button
          onClick={handleReset}
          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          title="Reset conversation"
          aria-label="Reset conversation and start over"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar"
        role="log"
        aria-live="polite"
        aria-label="Chat conversation"
      >
        {messages.map((message, index) => (
          <Message 
            key={index} 
            message={message} 
            isUser={message.role === 'user'} 
          />
        ))}
        
        {isLoading && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested questions - always visible at bottom */}
      {suggestions.length > 0 && (
        <div className="px-4 py-3 border-t border-border bg-card/30">
          <SuggestedQuestions 
            suggestions={suggestions}
            onSelect={handleSuggestionSelect}
            disabled={isLoading}
          />
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-card/30">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything about Mufi..."
            disabled={isLoading}
            className="flex-1 px-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all disabled:opacity-50 placeholder:text-muted-foreground"
            maxLength={1000}
            aria-label="Type your question about Mufida"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2.5 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
            aria-label="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
