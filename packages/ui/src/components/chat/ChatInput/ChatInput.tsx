import * as React from 'react';
import { AttachButton } from './AttachButton';
import { ModelSelector } from './ModelSelector';
import { SendButton } from './SendButton';
import { cn } from '@ai-assistant/shared';

/**
 * ChatInput - Main chat input component with pill shape
 * 
 * Features:
 * - Rounded pill shape (border-radius: 28px)
 * - Attach button (left)
 * - Text input (center)
 * - Model selector (right before send)
 * - Send button (right)
 * - Shadow and border as per reference design
 * - Max width centered horizontally
 * - RTL safe spacing
 */
export interface ChatInputProps {
  value?: string;
  onChange?: (value: string) => void;
  onSend?: () => void;
  onAttach?: () => void;
  placeholder?: string;
  model?: string;
  onModelChange?: (model: string) => void;
  models?: string[];
  disabled?: boolean;
  className?: string;
}

export const ChatInput = React.forwardRef<HTMLDivElement, ChatInputProps>(
  (
    {
      value = '',
      onChange,
      onSend,
      onAttach,
      placeholder = 'Send a message',
      model = 'gpt-4o',
      onModelChange,
      models,
      disabled = false,
      className,
    },
    ref
  ) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onSend?.();
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          'w-full px-4 py-4',
          className
        )}
      >
        <div
          className={cn(
            'max-w-3xl mx-auto',
            'flex items-center gap-2',
            'bg-[var(--bg-primary)] border border-[var(--border-subtle)]',
            'rounded-[28px] px-4 py-2',
            'shadow-sm',
            'transition-shadow hover:shadow-md'
          )}
        >
          <AttachButton
            onClick={onAttach}
            disabled={disabled}
            className="shrink-0"
          />

          <input
            type="text"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            aria-label="Chat message input"
            className={cn(
              'flex-1 bg-transparent border-none outline-none',
              'text-[var(--fg-primary)] placeholder:text-[var(--fg-placeholder)]',
              'px-2 py-1',
              'disabled:opacity-50'
            )}
          />

          <ModelSelector
            value={model}
            onChange={onModelChange}
            models={models}
            className="shrink-0"
          />

          <SendButton
            onClick={onSend}
            disabled={disabled || !value.trim()}
            className="shrink-0"
          />
        </div>
      </div>
    );
  }
);
ChatInput.displayName = 'ChatInput';
