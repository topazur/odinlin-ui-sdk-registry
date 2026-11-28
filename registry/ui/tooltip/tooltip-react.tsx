import {
  TooltipContent as TooltipContentPrimitive,
  Tooltip as TooltipPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from '@ui-sdk/react/tooltip';
import * as React from 'react';

export type TooltipProps = React.ComponentProps<typeof TooltipPrimitive>;
export type TooltipTriggerProps = React.ComponentProps<typeof TooltipTriggerPrimitive>;
export type TooltipContentProps = React.ComponentProps<typeof TooltipContentPrimitive>;

export const Tooltip = (props: TooltipProps) => {
  return <TooltipPrimitive {...props} />;
};

export const TooltipTrigger = React.forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  function TooltipTriggerRender(props, forwardedRef) {
    return <TooltipTriggerPrimitive {...props} ref={forwardedRef} />;
  },
);

export const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  function TooltipContentRender(props, forwardedRef) {
    return <TooltipContentPrimitive {...props} ref={forwardedRef} />;
  },
);
