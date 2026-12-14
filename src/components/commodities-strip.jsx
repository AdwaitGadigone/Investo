"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { PeriodPills } from "@/components/period-pills";

// Yahoo's text search buries gold behind an unrelated company, so this is a direct shortcut.
export function CommoditiesStrip({ commodities, periodChangesByTicker = {}, className = "mb-12" }) {
  // Day defaults to empty on weekends/holidays when markets are closed, week always has something to show.
  const [period, setPeriod] = useState("week");

  if (commodities.length === 0) return null;

  return (
    <div className={className}>
      <div className="mb-5">
        <p className="font-display text-2xl font-bold tracking-tight mb-3">Commodities</p>
        <PeriodPills value={period} onChange={setPeriod} layoutId="commodities-pill" />
      </div>

      <Reveal className="flex flex-wrap gap-3">
        {commodities.map((c) => {
          const periodChange = period === "day" ? null : periodChangesByTicker[c.ticker]?.[period];
          const changePct = period === "day" ? c.changePct : periodChange?.pct;
          const up = changePct != null && changePct >= 0;

          return (
            <Link
              key={c.ticker}
              href={`/commodities/${c.slug}`}
              className="glass rounded-lg px-5 py-3 hover:border-warm transition-colors min-w-36"
            >
              <p className="text-sm font-semibold">{c.label}</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-mono text-sm">${c.price.toFixed(2)}</span>
                <span className={`font-mono text-sm font-bold ${up ? "text-gain" : "text-loss"}`}>
                  {changePct != null ? `${up ? "+" : ""}${changePct.toFixed(2)}%` : "-"}
                </span>
              </div>
              {c.unit && <p className="text-xs text-text-muted mt-0.5">per {c.unit}</p>}
            </Link>
          );
        })}
      </Reveal>
    </div>
  );
}
