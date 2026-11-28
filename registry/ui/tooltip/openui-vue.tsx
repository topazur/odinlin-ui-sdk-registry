/* @jsxImportSource vue */
import type { ComponentRenderProps } from '@openuidev/vue-lang';

import { defineComponent as defineOpenUIComponent } from '@openuidev/vue-lang';
import { defineComponent as defineVueComponent } from 'vue';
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
} from './tooltip-vue';

export const tooltipSchema = z.object({
  props: tooltipSourceSchema.extend(tooltipCustomSchema.shape),
  slots: z.any(),
  attrs: htmlAttrsSchema,
  action: z.any().optional(),
});
export const tooltipTriggerSchema = z.object({
  props: tooltipTriggerSourceSchema.extend(tooltipTriggerCustomSchema.shape),
  slots: z.any(),
  attrs: htmlAttrsSchema,
  action: z.any().optional(),
});
export const tooltipContentSchema = z.object({
  props: tooltipContentSourceSchema.extend(tooltipContentCustomSchema.shape),
  slots: z.any(),
  attrs: htmlAttrsSchema,
  action: z.any().optional(),
});

function renderPart(parameters: ComponentRenderProps<any>, component: unknown, name: string) {
  return defineVueComponent(
    () => () => {
      const props = parameters.props?.props as Record<string, unknown> | undefined;
      const attrs = parameters.props?.attrs;
      const slots = parameters.props?.slots as Record<string, unknown> | undefined;
      const { allAttrs } = htmlAttrsConvert(attrs, 'vue');
      const children = slots?.children
        ? { default: () => parameters.renderNode(slots.children) }
        : undefined;
      const Component = component as any;
      return <Component {...allAttrs} {...props} v-slots={children} />;
    },
    { name, inheritAttrs: false, props: ['props', 'renderNode'] },
  );
}

export const Tooltip = defineOpenUIComponent({
  name: 'Tooltip',
  description: 'A short label or hint shown when a trigger is hovered or focused.',
  props: tooltipSchema,
  component: (parameters: ComponentRenderProps<z.infer<typeof tooltipSchema>>) =>
    renderPart(parameters, TooltipWrapper, 'OpenUIVueTooltip'),
});
export const TooltipTrigger = defineOpenUIComponent({
  name: 'TooltipTrigger',
  description: 'The control that a tooltip names or describes.',
  props: tooltipTriggerSchema,
  component: (parameters: ComponentRenderProps<z.infer<typeof tooltipTriggerSchema>>) =>
    renderPart(parameters, TooltipTriggerWrapper, 'OpenUIVueTooltipTrigger'),
});
export const TooltipContent = defineOpenUIComponent({
  name: 'TooltipContent',
  description: 'The text content displayed by a tooltip.',
  props: tooltipContentSchema,
  component: (parameters: ComponentRenderProps<z.infer<typeof tooltipContentSchema>>) =>
    renderPart(parameters, TooltipContentWrapper, 'OpenUIVueTooltipContent'),
});
