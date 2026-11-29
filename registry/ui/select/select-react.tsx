import {
  SelectContent as ContentPrimitive, Select as SelectPrimitive, SelectItem as ItemPrimitive,
  SelectItemIndicator as IndicatorPrimitive, SelectTrigger as TriggerPrimitive, SelectValue as ValuePrimitive,
} from '@ui-sdk/react/select';
import * as React from 'react';

export type SelectProps = React.ComponentProps<typeof SelectPrimitive>;
export type SelectTriggerProps = React.ComponentProps<typeof TriggerPrimitive>;
export type SelectValueProps = React.ComponentProps<typeof ValuePrimitive>;
export type SelectContentProps = React.ComponentProps<typeof ContentPrimitive>;
export type SelectItemProps = React.ComponentProps<typeof ItemPrimitive>;
export type SelectItemIndicatorProps = React.ComponentProps<typeof IndicatorPrimitive>;
export const Select = (props: SelectProps) => <SelectPrimitive {...props} />;
export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>((p, r) => <TriggerPrimitive {...p} ref={r} />);
export const SelectValue = React.forwardRef<HTMLSpanElement, SelectValueProps>((p, r) => <ValuePrimitive {...p} ref={r} />);
export const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>((p, r) => <ContentPrimitive {...p} ref={r} />);
export const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>((p, r) => <ItemPrimitive {...p} ref={r} />);
export const SelectItemIndicator = React.forwardRef<HTMLSpanElement, SelectItemIndicatorProps>((p, r) => <IndicatorPrimitive {...p} ref={r} />);
