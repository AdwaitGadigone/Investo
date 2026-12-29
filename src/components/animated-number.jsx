"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/react";

// The minus goes in front of the prefix, -$5.00 and not $-5.00.
function format(value, prefix, suffix, decimals) {
  return `${value < 0 ? "-" : ""}${prefix}${Math.abs(value).toFixed(decimals)}${suffix}`;
}

// Counts up on mount, writes the DOM node directly instead of re-rendering every frame.
export function AnimatedNumber({ value, prefix = "", suffix = "", decimals = 2 }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const controls = animate(0, value, {
      duration: 1,
      ease: "easeOut",
      onUpdate(latest) {
        node.textContent = format(latest, prefix, suffix, decimals);
      },
    });

    return () => controls.stop();
  }, [value, prefix, suffix, decimals]);

  return <span ref={ref}>{format(value, prefix, suffix, decimals)}</span>;
}
