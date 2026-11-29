import { z } from 'zod/v4';
export const menuSourceSchema = z.object({ defaultOpen:z.boolean(), open:z.boolean(), loop:z.boolean(), delay:z.number(), disabled:z.boolean(), debug:z.boolean() }).partial();
export const menuCustomSchema = z.object({});
export const menuContentSourceSchema = z.object({ side:z.enum(['top','right','bottom','left']), align:z.enum(['start','center','end']), sideOffset:z.number(), alignOffset:z.number(), collisionPadding:z.number(), arrowPadding:z.number(), keepMounted:z.boolean() }).partial();
export const menuItemSourceSchema = z.object({ value:z.string(), label:z.string(), disabled:z.boolean(), shortcut:z.string(), closeOnSelect:z.boolean(), destructive:z.boolean() }).partial();
export const menuGroupSourceSchema = z.object({});
export const menuGroupLabelSourceSchema = z.object({});
export const menuSeparatorSourceSchema = z.object({});
export const emptyCustomSchema = z.object({});
