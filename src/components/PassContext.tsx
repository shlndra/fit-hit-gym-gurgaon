"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

export interface PassBagItem {
  id: string;
  name: string;
  subtitle: string;
  unitPrice: number;
  image: string;
  quantity: number;
}

interface PassContextValue {
  items: PassBagItem[];
  isDrawerOpen: boolean;
  totalCount: number;
  subtotal: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<PassBagItem, "quantity">) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearBag: () => void;
}

const STORAGE_KEY = "fit-hit-pass-bag-v1";
const BAG_CHANGE_EVENT = "fit-hit-pass-bag-change";

const PassContext = createContext<PassContextValue | null>(null);

function readStoredBagJson(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function getServerBagJson(): string {
  return "[]";
}

function writeStoredBag(next: PassBagItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(BAG_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeToBag(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(BAG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(BAG_CHANGE_EVENT, callback);
  };
}

function parseBag(raw: string): PassBagItem[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (entry): entry is PassBagItem =>
          Boolean(entry) &&
          typeof entry === "object" &&
          typeof (entry as PassBagItem).id === "string" &&
          typeof (entry as PassBagItem).quantity === "number"
      );
    }
  } catch {
    // Ignore corrupt JSON
  }
  return [];
}

export function PassProvider({ children }: { children: React.ReactNode }) {
  const rawJson = useSyncExternalStore(
    subscribeToBag,
    readStoredBagJson,
    getServerBagJson
  );
  const items = useMemo(() => parseBag(rawJson), [rawJson]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((entry: Omit<PassBagItem, "quantity">) => {
    const current = parseBag(readStoredBagJson());
    const existing = current.find((i) => i.id === entry.id);
    const next = existing
      ? current.map((i) =>
          i.id === entry.id
            ? { ...i, quantity: Math.min(4, i.quantity + 1) }
            : i
        )
      : [...current, { ...entry, quantity: 1 }];
    writeStoredBag(next);
    setIsDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    const current = parseBag(readStoredBagJson());
    const next = current
      .map((i) =>
        i.id === id
          ? { ...i, quantity: Math.max(0, Math.min(4, i.quantity + delta)) }
          : i
      )
      .filter((i) => i.quantity > 0);
    writeStoredBag(next);
  }, []);

  const removeItem = useCallback((id: string) => {
    const current = parseBag(readStoredBagJson());
    writeStoredBag(current.filter((i) => i.id !== id));
  }, []);

  const clearBag = useCallback(() => {
    writeStoredBag([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isDrawerOpen,
      totalCount,
      subtotal,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [
      items,
      isDrawerOpen,
      totalCount,
      subtotal,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    ]
  );

  return <PassContext.Provider value={value}>{children}</PassContext.Provider>;
}

export function usePassBag(): PassContextValue {
  const ctx = useContext(PassContext);
  if (!ctx) {
    throw new Error("usePassBag must be used inside PassProvider");
  }
  return ctx;
}
