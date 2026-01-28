import { useState } from 'react';
import { cn } from '@ai-assistant/shared';

/**
 * Props for MessageInput component
 */
export interface MessageInputProps {
  /** Callback when message is sent */
  onSend: (message: string, model: string) => void;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Available model options */
  models?: string[];
  /** Default selected model */
  defaultModel?: string;
  /** Input placeholder text */
  placeholder?: string;
  /** Additional CSS classes */
  className?: string;
}

/**
 * MessageInput component for chat message input with model selection
 * Features a pill-shaped design with attach button, text input, model selector, and send button
 * 
 * @example
 * ```tsx
 * <MessageInput 
 *   onSend={(message, model) => console.log(message, model)}
 *   models={['gpt-4o', 'llama3']}
 *   placeholder="Send a message..."
 * />
 * ```
 */
export function MessageInput({
  onSend,
  disabled = false,
  models = ['gpt-4o', 'llama3'],
  defaultModel = 'gpt-4o',
  placeholder = 'Send a message...',
  className,
}: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [model, setModel] = useState(defaultModel);

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSend(message.trim(), model);
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow Shift+Enter for multi-line (though input doesn't support it, it's good practice)
    // Enter alone sends the message
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={cn(
      'flex items-center gap-3 bg-[var(--bg-tertiary)] rounded-3xl px-4 py-3',
      className
    )}>
      {/* Plus Button */}
      <button
        type="button"
        className="text-[var(--fg-tertiary)] hover:text-[var(--fg-primary)] transition-colors"
        aria-label="Attach file"
        disabled={disabled}
      >
        +
      </button>

      {/* Input */}
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 bg-transparent border-none outline-none text-[var(--fg-primary)] placeholder:text-[var(--fg-placeholder)]"
      />

      {/* Model Selector */}
      <select 
        value={model}
        onChange={(e) => setModel(e.target.value)}
        disabled={disabled}
        className="text-sm bg-transparent border-none outline-none text-[var(--fg-primary)]"
      >
        {models.map(m => <option key={m} value={m}>{m}</option>)}
      </select>

      {/* Send Button */}
      <button
        type="button"
        onClick={handleSend}
        disabled={disabled || !message.trim()}
        className="w-8 h-8 bg-[var(--interactive-default)] hover:bg-[var(--interactive-hover)] disabled:bg-[var(--interactive-disabled)] rounded-full flex items-center justify-center transition-colors"
        aria-label="Send message"
      >
        ➤
      </button>
    </div>
  );
}
