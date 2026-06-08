import React from "react";
import type { CartItem as CI } from "@/context/CartContext";
import QuantitySelector from "./QuantitySelector";
import useCart from "@/hooks/useCart";
import { itemTotal } from "@/utils/cartHelpers";

const CartItem = ({ item }: { item: CI }) => {
  const { updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-3 py-3 border-b border-border">
      {item.image ? (
        <img src={item.image} alt={item.name} className="w-16 h-12 object-cover rounded-md" />
      ) : (
        <div className="w-16 h-12 bg-secondary rounded-md flex items-center justify-center text-sm">Img</div>
      )}
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-sm">{item.name}</div>
            <div className="text-xs text-muted-foreground">₹{item.price} each</div>
          </div>
          <div className="font-semibold">₹{itemTotal(item)}</div>
        </div>
        <div className="mt-2">
          <QuantitySelector
            quantity={item.quantity}
            onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
            onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
          />
        </div>
      </div>
    </div>
  );
};

export default CartItem;
