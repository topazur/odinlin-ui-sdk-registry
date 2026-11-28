import type { ComponentRenderProps } from '@openuidev/react-lang';

import { action, defineComponent } from '@openuidev/react-lang';
import * as React from 'react';
import { z } from 'zod/v4';
import { htmlAttrsConvert, htmlAttrsSchema } from '../../lib/openui-attrs';
import {
  tooltipContentCustomSchema,
  tooltipContentSourceSchema,
  tooltipCustomSchema,
  tooltipSourceSchema,
  tooltipTriggerCustomSchema,
  tooltipTriggerSourceSchema,
} from './tooltip-props';
import {
  TooltipContent as TooltipContentWrapper,
  Tooltip as TooltipWrapper,
  TooltipTrigger as TooltipTriggerWrapper,
} from './tooltip-react';

export const tooltipSchema = z.object({
  props: tooltipSourceSchema.extend(tooltipCustomSchema.shape),
  slots: z.any(),
  attrs: htmlAttrsSchema,
  action: action().optional(),
});
export const tooltipTriggerSchema = z.object({
  props: tooltipTriggerSourceSchema.extend(tooltipTriggerCustomSchema.shape),
  slots: z.any(),
  attrs: htmlAttrsSchema,
  action: action().optional(),
});
export const tooltipContentSchema = z.object({
  props: tooltipContentSourceSchema.extend(tooltipContentCustomSchema.shape),
  slots: z.any(),
  attrs: htmlAttrsSchema,
  action: action().optional(),
});

function slotProps(parameters: ComponentRenderProps<any>) {
  const slots = parameters.props?.slots as Record<string, unknown> | undefined;
  const renderNode = parameters.renderNode;
  return slots?.children ? { children: renderNode(slots.children) } : undefined;
}

export const Tooltip = defineComponent({
  name: 'Tooltip',
  description: 'A short label or hint shown when a trigger is hovered or focused.',
  props: tooltipSchema,
  component: function OpenUIReactTooltip(
    parameters: ComponentRenderProps<z.infer<typeof tooltipSchema>>,
  ) {
    const { allAttrs } = htmlAttrsConvert(parameters.props?.attrs, 'react');
    return (
      <TooltipWrapper
        {...parameters.bindSource?.()}
        {...allAttrs}
        {...parameters.props?.props}
        {...slotProps(parameters)}
      />
    );
  },
});

export const TooltipTrigger = defineComponent({
  name: 'TooltipTrigger',
  description: 'The control that a tooltip names or describes.',
  props: tooltipTriggerSchema,
  component: function OpenUIReactTooltipTrigger(
    parameters: ComponentRenderProps<z.infer<typeof tooltipTriggerSchema>>,
  ) {
    const { allAttrs } = htmlAttrsConvert(parameters.props?.attrs, 'react');
    return (
      <TooltipTriggerWrapper
        {...parameters.bindSource?.()}
        {...allAttrs}
        {...parameters.props?.props}
        {...slotProps(parameters)}
      />
    );
  },
});

export const TooltipContent = defineComponent({
  name: 'TooltipContent',
  description: 'The text content displayed by a tooltip.',
  props: tooltipContentSchema,
  component: function OpenUIReactTooltipContent(
    parameters: ComponentRenderProps<z.infer<typeof tooltipContentSchema>>,
  ) {
    const { allAttrs } = htmlAttrsConvert(parameters.props?.attrs, 'react');
    return (
      <TooltipContentWrapper
        {...parameters.bindSource?.()}
        {...allAttrs}
        {...parameters.props?.props}
        {...slotProps(parameters)}
      />
    );
  },
});
