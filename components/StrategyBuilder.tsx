"use client";

import { useCallback } from "react";
import type { OptionLeg } from "@/lib/types";
import { STRATEGY_TEMPLATES, getTemplateById } from "@/lib/strategies";

type StrategyBuilderProps = {
  legs: OptionLeg[];
  spot: number;
  onLegsChange: (legs: OptionLeg[]) => void;
  onSpotChange: (spot: number) => void;
};

export function StrategyBuilder({
  legs,
  spot,
  onLegsChange,
  onSpotChange,
}: StrategyBuilderProps) {
  const setTemplate = useCallback(
    (templateId: string) => {
      const t = getTemplateById(templateId);
      if (t) onLegsChange(t.legs.map((l) => ({ ...l })));
    },
    [onLegsChange]
  );

  const updateLeg = useCallback(
    (index: number, updates: Partial<OptionLeg>) => {
      const next = legs.map((leg, i) =>
        i === index ? { ...leg, ...updates } : leg
      );
      onLegsChange(next);
    },
    [legs, onLegsChange]
  );

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
        Strategy
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Template
        </label>
        <select
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
          defaultValue=""
          onChange={(e) => {
            const v = e.target.value;
            if (v) setTemplate(v);
          }}
        >
          <option value="">Select strategy...</option>
          {STRATEGY_TEMPLATES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Spot price
        </label>
        <input
          type="number"
          min={1}
          step={10}
          value={spot}
          onChange={(e) => onSpotChange(Number(e.target.value) || spot)}
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
        />
      </div>

      <div>
        <div className="mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Legs
        </div>
        <div className="flex flex-col gap-3">
          {legs.map((leg, i) => (
            <div
              key={i}
              className="grid grid-cols-2 gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-600 dark:bg-zinc-800/50"
            >
              <div className="col-span-2 flex gap-2">
                <select
                  className="flex-1 rounded border border-zinc-300 bg-white px-2 py-1 text-xs dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
                  value={leg.type}
                  onChange={(e) =>
                    updateLeg(i, { type: e.target.value as "call" | "put" })
                  }
                >
                  <option value="call">Call</option>
                  <option value="put">Put</option>
                </select>
                <select
                  className="flex-1 rounded border border-zinc-300 bg-white px-2 py-1 text-xs dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
                  value={leg.position}
                  onChange={(e) =>
                    updateLeg(i, { position: e.target.value as "long" | "short" })
                  }
                >
                  <option value="long">Long</option>
                  <option value="short">Short</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] text-zinc-500">Strike</label>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={leg.strike}
                  onChange={(e) =>
                    updateLeg(i, { strike: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded border border-zinc-300 bg-white px-2 py-1 text-xs dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-500">Premium</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={leg.premium}
                  onChange={(e) =>
                    updateLeg(i, { premium: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded border border-zinc-300 bg-white px-2 py-1 text-xs dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
                />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] text-zinc-500">Quantity</label>
                <input
                  type="number"
                  min={1}
                  value={leg.quantity}
                  onChange={(e) =>
                    updateLeg(i, { quantity: Math.max(1, Number(e.target.value) || 1) })
                  }
                  className="w-full rounded border border-zinc-300 bg-white px-2 py-1 text-xs dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
