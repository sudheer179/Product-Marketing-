"use client";
import { useSyncExternalStore } from "react";

export const CONSENT_KEY = "cookie-consent";
const EVENT = "cookie-consent-change";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** null = not chosen yet, "essential" | "all" once chosen, "pending-server" during SSR. */
export function useConsent() {
  return useSyncExternalStore(subscribe, () => localStorage.getItem(CONSENT_KEY), () => "pending-server");
}

export function setConsent(value: "essential" | "all") {
  localStorage.setItem(CONSENT_KEY, value);
  window.dispatchEvent(new Event(EVENT));
}

/** Clears the saved choice so the cookie banner shows again. */
export function resetConsent() {
  localStorage.removeItem(CONSENT_KEY);
  window.dispatchEvent(new Event(EVENT));
}
