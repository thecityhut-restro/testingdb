import React from "react";
import { ShoppingCart } from "lucide-react";
import useCart from "@/hooks/useCart";

const CartIcon = () => {
  const { state, toggleCart } = useCart();
  const count = state.items.reduce((s, i) => s + i.quantity, 0);

  return (
    <button onClick={toggleCart} className="relative flex items-center gap-2">
      <ShoppingCart className="w-6 h-6" />
      {count > 0 && (
        <span className="absolute -right-2 -top-2 bg-red-600 text-white text-[11px] font-semibold rounded-full px-2 py-0.5">
          {count}
        </span>
      )}
    </button>
  );
};

export default CartIcon;
