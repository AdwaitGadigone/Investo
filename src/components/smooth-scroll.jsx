"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Mounted once in the root layout, drives the whole site's scroll feel. Lenis still fires native
// scroll events every frame, so Motion's useScroll (how-it-works.jsx's parallax) keeps working untouched.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Default duration (1.2) is tuned to feel native, barely perceptible. Pushed up with a slower-start
    // easing curve so each scroll tick visibly glides and settles instead of snapping, the "liquid" feel.
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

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
