"use client";

import { useState } from "react";
import { setInitialCapitalAction } from "@/lib/actions/portfolio";
import { Tooltip } from "@/components/tooltip";
import { AnimatedNumber } from "@/components/animated-number";

export function InitialCapitalCard({ initialAmount, totalValue }) {
  const [editing, setEditing] = useState(false);

  if (!initialAmount) {
    return (
      <div className="glass rounded-lg p-5 flex flex-col">
        <div className="flex items-center gap-1.5 mb-1">
          <p className="text-xs text-text-muted">Initial capital</p>
          <Tooltip text="How much you've put in in total, self-reported, not derived from your logged trades. Set it once here or with /portfolio capital in Discord." />
        </div>
        {editing ? (
          <form
            action={async (formData) => {
              await setInitialCapitalAction(formData);
              setEditing(false);
            }}
            className="flex items-center gap-2 mt-1"
          >
            <input
              type="number"
              step="any"
              name="amount"
              placeholder="Amount"
              autoFocus
              required
              className="w-full bg-bg border border-border rounded-md px-2 py-1.5 font-mono text-sm placeholder:font-sans placeholder:text-text-muted/60 focus:outline-none focus:border-discord transition-colors"
            />
            <button
              type="submit"
              className="bg-discord text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-discord-hover transition-colors shrink-0"
            >
              Save
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="font-mono text-sm text-discord hover:underline text-left mt-auto"
          >
            + Set initial amount
          </button>
        )}
      </div>
    );
  }

  const capitalPl = totalValue - initialAmount;
  const capitalPlUp = capitalPl >= 0;
  const capitalPlPct = (capitalPl / initialAmount) * 100;

  return (
    <div className="glass rounded-lg p-5">
      <div className="flex items-center gap-1.5 mb-1">
        <p className="text-xs text-text-muted">vs. initial capital</p>
        <Tooltip text="Total profit or loss versus what you've put in in total, self-reported with /portfolio capital or below. Different from all-time return, which is versus your average cost on currently-open positions only." />
      </div>
      {editing ? (
        <form
          action={async (formData) => {
            await setInitialCapitalAction(formData);
            setEditing(false);
          }}
          className="flex items-center gap-2 mt-1"
        >
          <input
            type="number"
            step="any"
            name="amount"
            defaultValue={initialAmount}
            autoFocus
            required
            className="w-full bg-bg border border-border rounded-md px-2 py-1.5 font-mono text-sm focus:outline-none focus:border-discord transition-colors"
          />
          <button
            type="submit"
            className="bg-discord text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-discord-hover transition-colors shrink-0"
          >
            Save
          </button>
        </form>
      ) : (
        <button type="button" onClick={() => setEditing(true)} className="text-left w-full">
          <p className={`font-mono text-2xl font-bold ${capitalPlUp ? "text-gain" : "text-loss"}`}>
            {capitalPlUp ? "+" : ""}
            <AnimatedNumber value={capitalPl} prefix="$" /> ({capitalPlUp ? "+" : ""}
            {capitalPlPct.toFixed(1)}%)
          </p>
          <p className="text-xs text-text-muted mt-1">${initialAmount.toLocaleString()} put in</p>
        </button>
      )}
    </div>
  );
}
