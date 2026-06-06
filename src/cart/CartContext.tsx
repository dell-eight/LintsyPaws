import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";
import type { Product } from "../data/products";

export type CartItem = {
  id: string;
  name: string;
  price: string;
  priceAmount: number;
  image: string;
  imageAlt: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  isCartOpen: boolean;
  addedItemName: string | null;
  cartCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  addItem: (product: Product) => void;
  increaseItem: (id: string) => void;
  decreaseItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  clearAddedItemName: () => void;
};

const STORAGE_KEY = "lintsypets-cart";
const SHIPPING_FEE = 0;

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored) as CartItem[];
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item) =>
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.priceAmount === "number" &&
        typeof item.quantity === "number" &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

function toCartItem(product: Product): CartItem {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    priceAmount: product.priceAmount,
    image: product.image,
    imageAlt: product.imageAlt,
    quantity: 1,
  };
}

export function formatPeso(amount: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CartProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (!addedItemName) return;
    const timeout = window.setTimeout(() => setAddedItemName(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [addedItemName]);

  const totals = useMemo(() => {
    const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.priceAmount * item.quantity, 0);
    const shippingFee = items.length > 0 ? SHIPPING_FEE : 0;
    return {
      cartCount,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
    };
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isCartOpen,
      addedItemName,
      ...totals,
      addItem(product) {
        setItems((current) => {
          const existing = current.find((item) => item.id === product.id);
          if (existing) {
            return current.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
            );
          }
          return [...current, toCartItem(product)];
        });
        setAddedItemName(product.name);
        setIsCartOpen(true);
      },
      increaseItem(id) {
        setItems((current) =>
          current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)),
        );
      },
      decreaseItem(id) {
        setItems((current) =>
          current
            .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
            .filter((item) => item.quantity > 0),
        );
      },
      removeItem(id) {
        setItems((current) => current.filter((item) => item.id !== id));
      },
      clearCart() {
        setItems([]);
      },
      openCart() {
        setIsCartOpen(true);
      },
      closeCart() {
        setIsCartOpen(false);
      },
      clearAddedItemName() {
        setAddedItemName(null);
      },
    }),
    [addedItemName, isCartOpen, items, totals],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
