import React, { createContext, useReducer, useEffect, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

type State = {
  items: CartItem[];
  isOpen: boolean;
};

type Action =
  | { type: "HYDRATE"; payload: State }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } };

const STORAGE_KEY = "cityhut_cart_v1";

const initialState: State = { items: [], isOpen: false };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload };
    case "OPEN_CART":
      return { ...state, isOpen: true };
    case "CLOSE_CART":
      return { ...state, isOpen: false };
    case "TOGGLE_CART":
      return { ...state, isOpen: !state.isOpen };
    case "ADD_ITEM": {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map((it) =>
            it.id === action.payload.id ? { ...it, quantity: it.quantity + action.payload.quantity } : it,
          ),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    }
    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== id) };
      }
      return { ...state, items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)) };
    }
    default:
      return state;
  }
}

type CartContextType = {
  state: State;
  addItem: (item: CartItem) => void;
  updateQuantity: (id: string, quantity: number) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as State;
        dispatch({ type: "HYDRATE", payload: parsed });
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items, isOpen: state.isOpen }));
    } catch (e) {
      // ignore
    }
  }, [state.items, state.isOpen]);

  const addItem = (item: CartItem) => dispatch({ type: "ADD_ITEM", payload: item });
  const updateQuantity = (id: string, quantity: number) => dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  const openCart = () => dispatch({ type: "OPEN_CART" });
  const closeCart = () => dispatch({ type: "CLOSE_CART" });
  const toggleCart = () => dispatch({ type: "TOGGLE_CART" });

  return (
    <CartContext.Provider value={{ state, addItem, updateQuantity, openCart, closeCart, toggleCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const CartContextConsumer = CartContext;

export default CartContext;
