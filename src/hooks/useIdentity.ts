import { useState, useCallback } from "react";
import type { Person } from "../data/costs";
import { PEOPLE } from "../data/costs";

const STORAGE_KEY = "bali-trip-identity";

export function useIdentity() {
  const [identity, setIdentityState] = useState<Person | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && PEOPLE.includes(stored as Person)) {
      return stored as Person;
    }
    return null;
  });

  const setIdentity = useCallback((name: Person) => {
    localStorage.setItem(STORAGE_KEY, name);
    setIdentityState(name);
  }, []);

  const clearIdentity = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setIdentityState(null);
  }, []);

  return { identity, setIdentity, clearIdentity };
}
