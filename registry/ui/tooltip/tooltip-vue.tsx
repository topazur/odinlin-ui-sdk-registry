/* @jsxImportSource vue */
import type { SlotsType } from 'vue';
import type { PrimitiveVue } from '../../lib/vue-factory';

import {
  TooltipContent as TooltipContentPrimitive,
  Tooltip as TooltipPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from '@ui-sdk/vue/tooltip';
import { defineComponent } from 'vue';

export type TooltipProps = PrimitiveVue.Props<typeof TooltipPrimitive>;
export type TooltipAttrs = PrimitiveVue.Attrs<typeof TooltipPrimitive>;
export type TooltipSlots = PrimitiveVue.Slots<typeof TooltipPrimitive>;
export type TooltipComponent = PrimitiveVue.Component<typeof TooltipPrimitive, TooltipProps>;
export const Tooltip = defineComponent(
  (rawProps, rawContext) => {
    const props = rawProps as TooltipProps;
    const attrs = rawContext.attrs as TooltipAttrs;
    return () => <TooltipPrimitive {...attrs} {...props} v-slots={rawContext.slots} />;
  },
  {
    name: 'Tooltip',
    inheritAttrs: false,
    slots: TooltipPrimitive.slots as SlotsType<TooltipSlots>,
    props: TooltipPrimitive.props,
  },
) as unknown as TooltipComponent;

export type TooltipTriggerProps = PrimitiveVue.Props<typeof TooltipTriggerPrimitive>;
export type TooltipTriggerAttrs = PrimitiveVue.Attrs<typeof TooltipTriggerPrimitive>;
export type TooltipTriggerSlots = PrimitiveVue.Slots<typeof TooltipTriggerPrimitive>;
export type TooltipTriggerComponent = PrimitiveVue.Component<
  typeof TooltipTriggerPrimitive,
  TooltipTriggerProps
>;
export const TooltipTrigger = defineComponent(
  (rawProps, rawContext) => {
    const props = rawProps as TooltipTriggerProps;
    const attrs = rawContext.attrs as TooltipTriggerAttrs;
    return () => <TooltipTriggerPrimitive {...attrs} {...props} v-slots={rawContext.slots} />;
  },
  { name: 'TooltipTrigger', inheritAttrs: false, props: TooltipTriggerPrimitive.props },
) as unknown as TooltipTriggerComponent;

export type TooltipContentProps = PrimitiveVue.Props<typeof TooltipContentPrimitive>;
export type TooltipContentAttrs = PrimitiveVue.Attrs<typeof TooltipContentPrimitive>;
export type TooltipContentSlots = PrimitiveVue.Slots<typeof TooltipContentPrimitive>;
export type TooltipContentComponent = PrimitiveVue.Component<
  typeof TooltipContentPrimitive,
  TooltipContentProps
>;
export const TooltipContent = defineComponent(
  (rawProps, rawContext) => {
    const props = rawProps as TooltipContentProps;
    const attrs = rawContext.attrs as TooltipContentAttrs;
    return () => <TooltipContentPrimitive {...attrs} {...props} v-slots={rawContext.slots} />;
  },
  { name: 'TooltipContent', inheritAttrs: false, props: TooltipContentPrimitive.props },
) as unknown as TooltipContentComponent;
