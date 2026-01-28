'use client';

import { 
  ChatContainer, 
  EmptyState, 
  ChatInput,
  Button,
} from '@ai-assistant/ui';
import { useUIStore } from '@ai-assistant/shared';
import { useTranslation } from '@ai-assistant/i18n';
import { useState } from 'react';

export default function Home() {
  const { t } = useTranslation();
  const { theme, locale, setTheme, setLocale } = useUIStore();
  const [message, setMessage] = useState('');
  const [selectedModel, setSelectedModel] = useState('gpt-4o');

  const handleSend = () => {
    if (message.trim()) {
      console.log('Sending message:', message, 'with model:', selectedModel);
      setMessage('');
    }
  };

  return (
    <ChatContainer>
      {/* Empty state - centered in the flex-1 area */}
      <EmptyState message="Start a conversation with your AI assistant" />

      {/* Theme switcher - temporary for testing */}
      <div className="absolute top-4 end-4 flex gap-2">
        <Button
          variant={theme === 'mono' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setTheme('mono')}
        >
          Mono
        </Button>
        <Button
          variant={theme === 'dark' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setTheme('dark')}
        >
          Dark
        </Button>
        <Button
          variant={theme === 'light' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setTheme('light')}
        >
          Light
        </Button>
        <Button
          variant={locale === 'fa' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setLocale('fa')}
        >
          فا
        </Button>
        <Button
          variant={locale === 'en' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setLocale('en')}
        >
          En
        </Button>
      </div>

      {/* Chat input - fixed at bottom */}
      <ChatInput
        value={message}
        onChange={setMessage}
        onSend={handleSend}
        placeholder={t('actions.send') || 'Send a message'}
        model={selectedModel}
        onModelChange={setSelectedModel}
        models={['gpt-4o', 'gpt-4', 'gpt-3.5-turbo', 'claude-3-opus']}
      />
    </ChatContainer>
  );
}
