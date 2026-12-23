"use client";

import { useEffect } from "react";

export default function Animations() {
  useEffect(() => {
    // Load GSAP only in the browser, after the static portfolio is interactive.
    void import("./motion");
  }, []);
  return null;
}
