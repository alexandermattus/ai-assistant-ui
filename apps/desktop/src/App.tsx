import { useEffect } from 'react';
import { MessageInput } from '@ai-assistant/ui';
import { useUIStore } from '@ai-assistant/shared';
import { i18n } from '@ai-assistant/i18n';

function App() {
  const { theme, locale } = useUIStore();

  useEffect(() => {
    // Initialize theme and locale on mount
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('dir', locale === 'fa' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', locale);
    i18n.changeLanguage(locale);
  }, [theme, locale]);

  const handleSend = (message: string, model: string) => {
    console.log('Send:', message, 'with', model);
  };

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="mb-12">
        <div className="w-16 h-16 rounded-full bg-[var(--fg-primary)] text-[var(--fg-inverse)] flex items-center justify-center text-2xl">
          AI
        </div>
        <h1 className="mt-4 text-xl font-medium text-[var(--fg-primary)]">
          AI Assistant
        </h1>
      </div>

      {/* Input */}
      <div className="w-full max-w-[680px]">
        <MessageInput onSend={handleSend} />
      </div>
    </main>
  );
}

export default App;
