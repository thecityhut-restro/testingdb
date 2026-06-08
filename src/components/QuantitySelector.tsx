import React from "react";
import { Plus, Minus } from "lucide-react";

interface Props {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  className?: string;
}

const QuantitySelector = ({ quantity, onDecrease, onIncrease, className }: Props) => {
  return (
    <div className={`inline-flex items-center justify-center gap-1 rounded-[6px] bg-primary ${className || ""}`}>
      <button
        onClick={onDecrease}
        className="h-8 min-w-[32px] px-[10px] rounded-l-[6px] text-primary-foreground hover:bg-primary/80 transition-colors"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="min-w-[24px] text-center text-sm font-semibold text-primary-foreground">{quantity}</span>
      <button
        onClick={onIncrease}
        className="h-8 min-w-[32px] px-[10px] rounded-r-[6px] text-primary-foreground hover:bg-primary/80 transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default QuantitySelector;
