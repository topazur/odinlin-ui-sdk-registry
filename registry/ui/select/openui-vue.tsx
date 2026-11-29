/* @jsxImportSource vue */
import { defineComponent as defineOpenUIComponent } from '@openuidev/vue-lang';
import { defineComponent as defineVueComponent } from 'vue';
import { z } from 'zod/v4';
import { htmlAttrsConvert, htmlAttrsSchema } from '../../lib/openui-attrs';
import * as s from './select-props';
import { Select as SelectW, SelectContent as ContentW, SelectItem as ItemW, SelectItemIndicator as IndicatorW, SelectTrigger as TriggerW, SelectValue as ValueW } from './select-vue';
const schema = (props: z.ZodTypeAny) => z.object({ props, slots: z.any(), attrs: htmlAttrsSchema, action: z.any().optional() });
export const selectSchema = schema(s.selectSourceSchema.extend(s.selectCustomSchema.shape));
export const selectTriggerSchema = schema(s.selectTriggerSourceSchema.extend(s.selectTriggerCustomSchema.shape));
export const selectValueSchema = schema(s.selectValueSourceSchema.extend(s.selectValueCustomSchema.shape));
export const selectContentSchema = schema(s.selectContentSourceSchema.extend(s.selectContentCustomSchema.shape));
export const selectItemSchema = schema(s.selectItemSourceSchema.extend(s.selectItemCustomSchema.shape));
export const selectItemIndicatorSchema = schema(s.selectItemIndicatorSourceSchema.extend(s.selectItemIndicatorCustomSchema.shape));
function register(name: string, description: string, props: any, Component: any) { return defineOpenUIComponent({ name, description, props, component: (p: any) => defineVueComponent(() => () => { const { allAttrs } = htmlAttrsConvert(p.props?.attrs, 'vue'); const x = p.props?.slots; const child = x?.children ? { default: () => p.renderNode(x.children) } : undefined; return <Component {...allAttrs} {...p.props?.props} v-slots={child} />; }, { name: `OpenUIVue${name}`, inheritAttrs: false, props: ['props', 'renderNode'] }) }); }
export const Select = register('Select', 'A control for choosing one or more values.', selectSchema, SelectW);
export const SelectTrigger = register('SelectTrigger', 'The button that opens a select list.', selectTriggerSchema, TriggerW);
export const SelectValue = register('SelectValue', 'The selected label shown in a select trigger.', selectValueSchema, ValueW);
export const SelectContent = register('SelectContent', 'The popup list of select options.', selectContentSchema, ContentW);
export const SelectItem = register('SelectItem', 'An option in a select list.', selectItemSchema, ItemW);
export const SelectItemIndicator = register('SelectItemIndicator', 'The indicator shown for a selected option.', selectItemIndicatorSchema, IndicatorW);
