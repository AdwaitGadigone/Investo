"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

// Same dropdown as the search bar, but picking a result fills the field instead of navigating.
export function TickerAutocomplete({ name = "ticker", placeholder = "Ticker", className = "" }) {
  const [value, setValue] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  // Tracks the most recently fired query, so a slower earlier response can't overwrite a faster later one.
  const latestQuery = useRef("");

  useEffect(() => {
    const query = value.trim();
    if (query.length === 0) return;

    const timeout = setTimeout(async () => {
      latestQuery.current = query;
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        if (latestQuery.current === query) setResults(data.results ?? []);
      } catch {
        if (latestQuery.current === query) setResults([]);
      }
    }, 200);

    return () => clearTimeout(timeout);
  }, [value]);

  useEffect(() => {
    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={containerRef} className="relative flex-1 min-w-24">
      <input
        type="text"
        name={name}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (!e.target.value.trim()) {
            // Forgets the pending query too, so a late response can't reopen the dropdown on an empty box.
            latestQuery.current = "";
            setResults([]);
          }
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        required
        autoComplete="off"
        className={className}
      />

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute z-30 mt-2 w-full min-w-64 max-w-[calc(100vw-2rem)] solid-overlay rounded-lg overflow-hidden"
          >
            {results.map((r) => (
              <button
                key={r.symbol}
                type="button"
                onClick={() => {
                  setValue(r.symbol);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-discord/15 transition-colors"
              >
                <span>
                  <span className="font-mono font-semibold text-sm">{r.symbol}</span>
                  <span className="text-text-muted text-xs ml-2">{r.name}</span>
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  {r.type && (
                    <span className="text-xs text-discord bg-discord/10 rounded-full px-2 py-0.5">{r.type}</span>
                  )}
                  {r.exchange && (
                    <span className="text-xs text-text-muted font-mono">{r.exchange}</span>
                  )}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
