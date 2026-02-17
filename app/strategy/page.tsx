"use client";

import { useMemo, useState, useCallback } from "react";
import { StrategyBuilder } from "@/components/StrategyBuilder";
import { PayoffChart } from "@/components/PayoffChart";
import { MetricsPanel } from "@/components/MetricsPanel";
import { PriceSlider } from "@/components/PriceSlider";
import type { OptionLeg } from "@/lib/types";
import { calculateMetrics, generatePriceRange } from "@/lib/metrics";
import { calculateStrategyPnL } from "@/lib/payoff";
import { getTemplateById } from "@/lib/strategies";

const DEFAULT_SPOT = 3000;
const DEFAULT_LEGS: OptionLeg[] = getTemplateById("iron-condor")!.legs.map(
  (l) => ({ ...l })
);

export default function StrategyPage() {
  const [spot, setSpot] = useState(DEFAULT_SPOT);
  const [legs, setLegs] = useState<OptionLeg[]>(DEFAULT_LEGS);
  const [simulatedPrice, setSimulatedPrice] = useState(spot);

  const metrics = useMemo(
    () => calculateMetrics(spot, legs),
    [spot, legs]
  );

  const priceRange = useMemo(
    () => generatePriceRange(spot, legs),
    [spot, legs]
  );

  const sliderMin = priceRange[0] ?? Math.floor(spot * 0.5);
  const sliderMax = priceRange[priceRange.length - 1] ?? Math.ceil(spot * 1.5);

  const currentPnL = useMemo(
    () => calculateStrategyPnL(simulatedPrice, legs),
    [simulatedPrice, legs]
  );

  const syncSliderToSpot = useCallback(() => {
    setSimulatedPrice(spot);
  }, [spot]);

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Options Strategy Lab
          </h1>
          <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
            Build a strategy, see the payoff at expiry, and simulate price movement.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr_280px]">
          <aside className="order-2 lg:order-1">
            <StrategyBuilder
              legs={legs}
              spot={spot}
              onLegsChange={setLegs}
              onSpotChange={(s) => {
                setSpot(s);
                setSimulatedPrice((prev) => (prev === spot ? s : prev));
              }}
            />
          </aside>

          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <PayoffChart
              metrics={metrics}
              spot={spot}
              simulatedPrice={simulatedPrice}
              currentPnL={currentPnL}
            />
            <PriceSlider
              min={sliderMin}
              max={sliderMax}
              value={simulatedPrice}
              onChange={setSimulatedPrice}
              label="Simulated price"
            />
            <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span>Spot: ${spot}</span>
              <button
                type="button"
                onClick={syncSliderToSpot}
                className="rounded bg-zinc-200 px-2 py-0.5 text-xs font-medium hover:bg-zinc-300 dark:bg-zinc-700 dark:hover:bg-zinc-600"
              >
                Reset slider to spot
              </button>
            </div>
          </div>

          <aside className="order-3">
            <MetricsPanel
              metrics={metrics}
              simulatedPrice={simulatedPrice}
              currentPnL={currentPnL}
              spot={spot}
            />
          </aside>
        </div>
      </main>
    </div>
  );
}
