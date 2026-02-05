import { Github, ExternalLink } from 'lucide-react';
import ChatWidget from './components/ChatWidget';
import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
              <img src="/logo-icon.png" alt="Mufida Andi's logo" className="w-9 h-9 object-contain" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold gradient-text">
                Mufi's AI Assistant
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Ask me anything about Mufida's skills and experience
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a 
              href="https://heymufi.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Visit Mufida's portfolio website at heymufi.com"
            >
              <ExternalLink className="w-4 h-4" />
              Portfolio
            </a>
            <a 
              href="https://github.com/mufidaandi" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Visit Mufida's GitHub profile at github.com/mufidaandi"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Info card */}
        <div className="mb-8 p-4 bg-card/50 border border-border rounded-xl">
          <h2 className="text-sm font-mono text-purple-400 mb-2">💡 About this chatbot</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This AI assistant is powered by Google Gemini and knows all about Mufi's professional 
            background, skills, and projects. It's perfect for recruiters and hiring managers 
            who want to learn more about her. Try asking about her tech stack, experience, 
            or availability!
          </p>
        </div>

        {/* Chat widget */}
        <ChatWidget />
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            Built with 💜 by <a href="https://heymufi.com" className="text-purple-400 hover:text-purple-300 transition-colors">Mufida Andi</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
