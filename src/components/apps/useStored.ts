"use client";
import { useEffect, useState } from "react";

/** useState that loads from and saves to localStorage. Only use in components rendered with ssr:false. */
export function useStored<T>(key: string, initial: () => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw) as T;
    } catch {}
    return initial();
  });
  useEffect(() => {
    const id = setTimeout(() => localStorage.setItem(key, JSON.stringify(value)), 300);
    return () => clearTimeout(id);
  }, [key, value]);
  return [value, setValue] as const;
}

export const uid = () => Math.random().toString(36).slice(2, 10);
