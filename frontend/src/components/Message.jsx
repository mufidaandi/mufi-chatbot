import { ExternalLink } from 'lucide-react';
import { parseResponse, navigateToSection } from '../lib/utils';

export default function Message({ message, isUser }) {
  // Parse the message for navigation commands if it's from the bot
  const { text, navigation } = isUser 
    ? { text: message.content, navigation: null }
    : parseResponse(message.content);

  const handleNavigate = () => {
    if (navigation) {
      navigateToSection(navigation);
    }
  };

  if (isUser) {
    return (
      <div className="flex items-start gap-3 justify-end message-animate">
        {/* User message bubble */}
        <div className="max-w-[80%] bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-2xl rounded-tr-sm px-4 py-3">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 message-animate">
      {/* Bot avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 overflow-hidden">
        <img src="/chatbot-icon.svg" alt="AI Assistant" className="w-6 h-6 object-contain" />
      </div>
      
      {/* Bot message bubble */}
      <div className="max-w-[80%]">
        <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">{text}</p>
        </div>
        
        {/* Navigation button if available */}
        {navigation && (
          <button
            onClick={handleNavigate}
            className="mt-2 inline-flex items-center gap-1 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors"
            aria-label={`Navigate to ${navigation} section on portfolio`}
          >
            <ExternalLink className="w-3 h-3" />
            Go to {navigation}
          </button>
        )}
      </div>
    </div>
  );
}
