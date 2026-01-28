'use client';

import { MessageInput } from '@ai-assistant/ui';

export default function ChatPage() {
  const handleSend = async (message: string, model: string) => {
    console.log('Send:', message, 'with', model);
  };

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="mb-12 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-[var(--fg-primary)] text-[var(--fg-inverse)] flex items-center justify-center text-2xl">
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
