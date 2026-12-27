"use client";

import { useEffect } from "react";

// Scrolls to the element named in the URL hash once the page has mounted.
export function ScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return null;
}
