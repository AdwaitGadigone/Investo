"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Mounted once in the root layout, drives the whole site's scroll feel. Lenis still fires native
// scroll events every frame, so Motion's useScroll (how-it-works.jsx's parallax) keeps working untouched.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

    let frame;
    function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
