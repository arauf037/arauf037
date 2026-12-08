"use client";
import { useEffect, useRef } from "react";

/**
 * While `open`, the phone's Back button closes this overlay (film, photo viewer, menu) instead of
 * leaving the screen. Works by adding one history entry while the overlay is open.
 */
export function useBackToClose(open: boolean, close: () => void) {
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!open) return;
    history.pushState({ ...(history.state ?? {}), overlay: true }, "");
    const onPop = () => closeRef.current();
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      if (history.state?.overlay) history.back();   // closed with a button: drop our history entry
    };
  }, [open]);
}
