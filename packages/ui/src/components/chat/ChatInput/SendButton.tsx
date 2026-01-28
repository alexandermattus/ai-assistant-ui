import * as React from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from '../../primitives/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../primitives/tooltip';
import { cn } from '@ai-assistant/shared';

/**
 * SendButton - Button for sending chat messages
 * 
 * Features:
 * - Arrow up icon
 * - Tooltip support
 * - Non-functional placeholder for now
 */
export interface SendButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const SendButton = React.forwardRef<HTMLButtonElement, SendButtonProps>(
  ({ onClick, disabled = false, className }, ref) => {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              ref={ref}
              variant="default"
              size="sm"
              onClick={onClick}
              disabled={disabled}
              aria-label="Send message"
              className={cn('h-9 w-9 p-0 rounded-full', className)}
            >
              <ArrowUp size={18} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Send message</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }
);
SendButton.displayName = 'SendButton';
