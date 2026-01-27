import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../../primitives/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../primitives/dropdown-menu';
import { cn } from '@ai-assistant/shared';

/**
 * ModelSelector - Dropdown for selecting AI model
 * 
 * Features:
 * - Shows current model
 * - Dropdown menu for model selection
 * - Supports multiple models (gpt-4o, etc.)
 */
export interface ModelSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
  models?: string[];
  className?: string;
}

const DEFAULT_MODELS = ['gpt-4o', 'gpt-4', 'gpt-3.5-turbo'];

export const ModelSelector = React.forwardRef<HTMLButtonElement, ModelSelectorProps>(
  ({ value = 'gpt-4o', onChange, models = DEFAULT_MODELS, className }, ref) => {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={ref}
            variant="ghost"
            size="sm"
            className={cn(
              'h-9 px-3 text-xs font-medium',
              'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]',
              'gap-1',
              className
            )}
          >
            {value}
            <ChevronDown size={14} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          {models.map((model) => (
            <DropdownMenuItem
              key={model}
              onClick={() => onChange?.(model)}
              className={cn(
                value === model && 'bg-[var(--bg-secondary)]'
              )}
            >
              {model}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
);
ModelSelector.displayName = 'ModelSelector';
