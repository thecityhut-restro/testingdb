import type { CartItem } from "@/context/CartContext";

export const itemTotal = (item: CartItem) => item.price * item.quantity;

export const grandTotal = (items: CartItem[]) => items.reduce((s, i) => s + itemTotal(i), 0);

export const totalQuantity = (items: CartItem[]) => items.reduce((s, i) => s + i.quantity, 0);
