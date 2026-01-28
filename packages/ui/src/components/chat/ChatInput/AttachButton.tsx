import * as React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../../primitives/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../primitives/tooltip';
import { cn } from '@ai-assistant/shared';

/**
 * AttachButton - Button for attaching files to the chat
 * 
 * Features:
 * - Plus icon
 * - Tooltip support
 * - Non-functional placeholder for now
 */
export interface AttachButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const AttachButton = React.forwardRef<HTMLButtonElement, AttachButtonProps>(
  ({ onClick, disabled = false, className }, ref) => {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              ref={ref}
              variant="ghost"
              size="sm"
              onClick={onClick}
              disabled={disabled}
              aria-label="Attach file"
              className={cn('h-9 w-9 p-0 rounded-full', className)}
            >
              <Plus size={18} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Attach file</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }
);
AttachButton.displayName = 'AttachButton';
