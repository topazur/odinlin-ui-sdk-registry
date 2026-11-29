/* @jsxImportSource vue */
import type { SlotsType } from 'vue';
import type { PrimitiveVue } from '../../lib/vue-factory';
import { SelectContent as ContentPrimitive, Select as SelectPrimitive, SelectItem as ItemPrimitive, SelectItemIndicator as IndicatorPrimitive, SelectTrigger as TriggerPrimitive, SelectValue as ValuePrimitive } from '@ui-sdk/vue/select';
import { defineComponent } from 'vue';

type Wrap<P> = { props: P; attrs: Record<string, unknown>; slots: Record<string, any> };
function wrap<T extends any>(primitive: any, name: string) {
  return defineComponent((rawProps, rawContext) => {
    const props = rawProps as Wrap<T>['props'];
    const Component = primitive;
    return () => <Component {...(rawContext.attrs as Wrap<T>['attrs'])} {...(props as Record<string, unknown>)} v-slots={rawContext.slots} />;
  }, { name, inheritAttrs: false, props: primitive.props, slots: primitive.slots as SlotsType<any> }) as any;
}
export const Select = wrap<PrimitiveVue.Props<typeof SelectPrimitive>>(SelectPrimitive, 'Select');
export const SelectTrigger = wrap<PrimitiveVue.Props<typeof TriggerPrimitive>>(TriggerPrimitive, 'SelectTrigger');
export const SelectValue = wrap<PrimitiveVue.Props<typeof ValuePrimitive>>(ValuePrimitive, 'SelectValue');
export const SelectContent = wrap<PrimitiveVue.Props<typeof ContentPrimitive>>(ContentPrimitive, 'SelectContent');
export const SelectItem = wrap<PrimitiveVue.Props<typeof ItemPrimitive>>(ItemPrimitive, 'SelectItem');
export const SelectItemIndicator = wrap<PrimitiveVue.Props<typeof IndicatorPrimitive>>(IndicatorPrimitive, 'SelectItemIndicator');
