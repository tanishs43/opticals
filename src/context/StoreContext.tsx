"use client";

import React, { createContext, useContext, useState } from "react";
import { EyewearProduct, FrameCategory } from "@/data/catalog";

export interface BagItem {
  product: EyewearProduct;
  lensOption: string;
  quantity: number;
}

interface StoreContextValue {
  bag: BagItem[];
  addToBag: (product: EyewearProduct, lensOption?: string) => void;
  removeFromBag: (productId: string, lensOption: string) => void;
  updateQuantity: (productId: string, lensOption: string, delta: number) => void;
  clearBag: () => void;
  totalItems: number;
  subtotal: number;
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  activeProduct: EyewearProduct | null;
  setActiveProduct: (product: EyewearProduct | null) => void;
  selectedCategory: FrameCategory | "All";
  setSelectedCategory: (category: FrameCategory | "All") => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<EyewearProduct | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<FrameCategory | "All">("All");

  const addToBag = (product: EyewearProduct, lensOption = "Clear Anti-Reflective") => {
    setBag((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.lensOption === lensOption
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, lensOption, quantity: 1 }];
    });
    setIsBagOpen(true);
  };

  const removeFromBag = (productId: string, lensOption: string) => {
    setBag((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.lensOption === lensOption)
      )
    );
  };

  const updateQuantity = (productId: string, lensOption: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.lensOption === lensOption) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const clearBag = () => setBag([]);

  const totalItems = bag.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        bag,
        addToBag,
        removeFromBag,
        updateQuantity,
        clearBag,
        totalItems,
        subtotal,
        isBagOpen,
        setIsBagOpen,
        isSearchOpen,
        setIsSearchOpen,
        activeProduct,
        setActiveProduct,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
