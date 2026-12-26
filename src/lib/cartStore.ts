"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { products } from "@/data/products";

export type CartLine = { productId: string; quantity: number; color: string; size: string };
type Order = { id: string; total: number; status: "PAID" | "PREPARING" | "SHIPPED" | "DELIVERED"; date: string };
type Store = {
  cart: CartLine[];
  soldOut: string[];
  orders: Order[];
  drawerOpen: boolean;
  add: (productId: string, color?: string, size?: string) => void;
  remove: (productId: string, color: string, size: string) => void;
  quantity: (productId: string, color: string, size: string, delta: number) => void;
  toggleSoldOut: (id: string) => void;
  addOrder: (total: number) => void;
  setOrderStatus: (id: string, status: Order["status"]) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  clear: () => void;
};

export const useCart = create<Store>()(persist((set) => ({
  cart: [],
  soldOut: [],
  orders: [
    { id: "G-26001", total: 279000, status: "PREPARING", date: "오늘 10:24" },
    { id: "G-26002", total: 148000, status: "PAID", date: "오늘 09:12" },
  ],
  drawerOpen: false,
  add: (productId, color, size) => set((state) => {
    if (state.soldOut.includes(productId)) return {};
    const product = products.find((item) => item.id === productId)!;
    const selectedColor = color ?? product.colors[0];
    const selectedSize = size ?? product.sizes[0];
    const existing = state.cart.find((item) => item.productId === productId && item.color === selectedColor && item.size === selectedSize);
    return {
      cart: existing
        ? state.cart.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item)
        : [...state.cart, { productId, color: selectedColor, size: selectedSize, quantity: 1 }],
    };
  }),
  remove: (productId, color, size) => set((state) => ({
    cart: state.cart.filter((item) => !(item.productId === productId && item.color === color && item.size === size)),
  })),
  quantity: (productId, color, size, delta) => set((state) => ({
    cart: state.cart.map((item) => item.productId === productId && item.color === color && item.size === size
      ? { ...item, quantity: Math.max(1, item.quantity + delta) }
      : item),
  })),
  toggleSoldOut: (id) => set((state) => ({
    soldOut: state.soldOut.includes(id) ? state.soldOut.filter((item) => item !== id) : [...state.soldOut, id],
  })),
  addOrder: (total) => set((state) => ({
    orders: [{ id: `G-${Date.now().toString().slice(-5)}`, total, status: "PAID", date: "방금 전" }, ...state.orders],
    cart: [],
  })),
  setOrderStatus: (id, status) => set((state) => ({
    orders: state.orders.map((order) => order.id === id ? { ...order, status } : order),
  })),
  openDrawer: () => set({ drawerOpen: true }),
  closeDrawer: () => set({ drawerOpen: false }),
  clear: () => set({ cart: [] }),
}), {
  name: "gyeop-store",
  storage: createJSONStorage(() => localStorage),
  partialize: (state) => ({ cart: state.cart, soldOut: state.soldOut, orders: state.orders }),
}));
