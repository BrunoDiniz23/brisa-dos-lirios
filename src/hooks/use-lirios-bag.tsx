import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { LiriosProduct, LiriosSize } from "@/lib/lirios-data";

export type LiriosBagItem = {
  product: LiriosProduct;
  size: LiriosSize;
  quantity: number;
};

type LiriosBagContextValue = {
  items: LiriosBagItem[];
  count: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  addItem: (product: LiriosProduct, size: LiriosSize, qty?: number) => void;
  updateQty: (productId: string, size: LiriosSize, delta: number) => void;
  removeItem: (productId: string, size: LiriosSize) => void;
  clear: () => void;
};

const BAG_KEY = "brisa-lirios-bag-v1";
const LiriosBagContext = createContext<LiriosBagContextValue | null>(null);

export function LiriosBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LiriosBagItem[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BAG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed as LiriosBagItem[]);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(BAG_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  function addItem(product: LiriosProduct, size: LiriosSize, qty = 1) {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item,
        );
      }
      return [...prev, { product, size, quantity: qty }];
    });
    toast.success(`${product.name} (${size}) adicionado à sacola.`);
  }

  function updateQty(productId: string, size: LiriosSize, delta: number) {
    setItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(productId: string, size: LiriosSize) {
    setItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size)),
    );
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <LiriosBagContext.Provider
      value={{ items, count, open, setOpen, addItem, updateQty, removeItem, clear }}
    >
      {children}
    </LiriosBagContext.Provider>
  );
}

export function useLiriosBag() {
  const ctx = useContext(LiriosBagContext);
  if (!ctx) throw new Error("useLiriosBag must be used inside LiriosBagProvider");
  return ctx;
}
