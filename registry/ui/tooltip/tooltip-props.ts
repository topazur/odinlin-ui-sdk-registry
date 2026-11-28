import type { ComponentObjectPropsOptions, PropType } from 'vue';

import { z } from 'zod/v4';

export const tooltipSourceSchema = z
  .object({
    defaultOpen: z.boolean(),
    open: z.boolean(),
    disabled: z.boolean(),
    toggleable: z.boolean(),
    closeOnPress: z.boolean(),
    delay: z.number(),
    closeDelay: z.number(),
    type: z.enum(['label', 'description']),
    shortcut: z.string(),
    debug: z.boolean(),
  })
  .partial();
export type TooltipSourceProps = z.input<typeof tooltipSourceSchema>;

export const tooltipCustomSchema = z.object({});
export type TooltipCustomProps = z.input<typeof tooltipCustomSchema>;

export const tooltipTriggerSourceSchema = z.object({});
export type TooltipTriggerSourceProps = z.input<typeof tooltipTriggerSourceSchema>;
export const tooltipTriggerCustomSchema = z.object({});
export type TooltipTriggerCustomProps = z.input<typeof tooltipTriggerCustomSchema>;

export const tooltipContentSourceSchema = z
  .object({
    side: z.enum(['top', 'right', 'bottom', 'left']),
    align: z.enum(['start', 'center', 'end']),
    sideOffset: z.number(),
    alignOffset: z.number(),
    collisionPadding: z.number(),
    arrowPadding: z.number(),
  })
  .partial();
export type TooltipContentSourceProps = z.input<typeof tooltipContentSourceSchema>;
export const tooltipContentCustomSchema = z.object({});
export type TooltipContentCustomProps = z.input<typeof tooltipContentCustomSchema>;

function enumValidator<T extends z.ZodType>(schema: T) {
  return (value: unknown) => schema.safeParse(value).success;
}

export const tooltipCustomVueProps = {
  type: {
    type: String as PropType<TooltipSourceProps['type']>,
    validator: enumValidator(tooltipSourceSchema.shape.type),
  },
} satisfies ComponentObjectPropsOptions<TooltipSourceProps>;
