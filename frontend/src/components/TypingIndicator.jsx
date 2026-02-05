export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 message-animate">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 overflow-hidden">
        <img src="/chatbot-icon.svg" alt="Mufi AI" className="w-6 h-6 object-contain" />
      </div>
      
      {/* Typing bubble */}
      <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot" />
          <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot" />
          <div className="w-2 h-2 bg-purple-400 rounded-full typing-dot" />
        </div>
      </div>
    </div>
  );
}
