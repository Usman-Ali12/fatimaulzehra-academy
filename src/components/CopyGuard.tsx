"use client";

import { useEffect } from "react";

/**
 * Deters casual copying: right-click menu, dragging images, copying page text and the
 * view-source / save shortcuts are blocked outside form fields. This stops casual copying only;
 * anything a browser can show can still be copied by a determined person, so legal protection
 * is in the Terms and Conditions (copyright notice).
 */
export function CopyGuard() {
  useEffect(() => {
    const inField = (t: EventTarget | null) =>
      t instanceof HTMLElement && !!t.closest("input, textarea, select, [contenteditable='true']");
    const block = (e: Event) => {
      if (!inField(e.target)) e.preventDefault();
    };
    const keys = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (inField(e.target)) return;
      if ((mod && ["u", "s", "p"].includes(k)) || (mod && k === "c") || (mod && e.shiftKey && ["i", "j", "c"].includes(k)) || k === "f12") {
        e.preventDefault();
      }
    };
    for (const ev of ["contextmenu", "copy", "cut", "dragstart"]) document.addEventListener(ev, block);
    document.addEventListener("keydown", keys);
    return () => {
      for (const ev of ["contextmenu", "copy", "cut", "dragstart"]) document.removeEventListener(ev, block);
      document.removeEventListener("keydown", keys);
    };
  }, []);
  return null;
}
