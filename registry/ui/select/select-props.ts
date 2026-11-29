import { z } from 'zod/v4';

export const selectSourceSchema = z.object({
  defaultValue: z.string(),
  value: z.string(),
  multiple: z.boolean(),
  disabled: z.boolean(),
  required: z.boolean(),
  name: z.string(),
  placeholder: z.string(),
  defaultOpen: z.boolean(),
  open: z.boolean(),
  loop: z.boolean(),
  closeOnSelect: z.boolean(),
  debug: z.boolean(),
}).partial();
export const selectCustomSchema = z.object({});
export const selectTriggerSourceSchema = z.object({}).partial();
export const selectTriggerCustomSchema = z.object({});
export const selectValueSourceSchema = z.object({ placeholder: z.string(), maxLabels: z.number() }).partial();
export const selectValueCustomSchema = z.object({});
export const selectContentSourceSchema = z.object({
  side: z.enum(['top', 'right', 'bottom', 'left']),
  align: z.enum(['start', 'center', 'end']),
  sideOffset: z.number(),
  alignOffset: z.number(),
  collisionPadding: z.number(),
  arrowPadding: z.number(),
  alignItemWithTrigger: z.boolean(),
  keepMounted: z.boolean(),
}).partial();
export const selectContentCustomSchema = z.object({});
export const selectItemSourceSchema = z.object({ value: z.string(), label: z.string(), disabled: z.boolean() }).partial();
export const selectItemCustomSchema = z.object({});
export const selectItemIndicatorSourceSchema = z.object({ keepMounted: z.boolean() }).partial();
export const selectItemIndicatorCustomSchema = z.object({});
