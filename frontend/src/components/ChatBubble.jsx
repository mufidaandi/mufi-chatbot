import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import ChatWidget from './ChatWidget';

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[380px] h-[500px] z-50 shadow-2xl shadow-purple-500/10 rounded-2xl overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300">
          <ChatWidget embedded />
        </div>
      )}

      {/* Floating bubble button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center justify-center overflow-hidden ${
          isOpen 
            ? 'bg-card border border-border hover:bg-muted rotate-0' 
            : 'bg-gradient-to-r from-purple-600 to-purple-500 hover:shadow-xl hover:shadow-purple-500/25 chat-bubble-pulse'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-foreground" />
        ) : (
          <img src="/logo-icon.png" alt="Mufi" className="w-8 h-8 object-contain" />
        )}
      </button>
    </>
  );
}
