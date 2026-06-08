import React from "react";
import useCart from "@/hooks/useCart";
import CartItem from "./CartItem";
import { grandTotal } from "@/utils/cartHelpers";

const CartDrawer = () => {
  const { state, closeCart } = useCart();
  const items = state.items;
  const total = grandTotal(items);

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-card shadow-lg transform transition-transform duration-300 z-50 ${
        state.isOpen ? "translate-x-0" : "translate-x-full"
      }`}
      role="dialog"
      aria-hidden={!state.isOpen}
    >
      <div className="h-full flex flex-col">
        <div className="px-4 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-lg font-semibold">Your Order</h3>
          <button onClick={closeCart} className="text-xl font-semibold">✕</button>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="h-full overflow-y-auto px-4 py-4 space-y-3">
            {items.length === 0 ? (
              <div className="text-sm text-muted-foreground">Your cart is empty</div>
            ) : (
              items.map((it) => <CartItem key={it.id} item={it} />)
            )}
          </div>
        </div>

        <div className="border-t border-border bg-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="font-semibold">Total</div>
            <div className="text-lg font-bold">₹{total}</div>
          </div>
          <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold">Place Order • ₹{total}</button>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
