"use client";

import type { StrategyMetrics } from "@/lib/metrics";

type MetricsPanelProps = {
  metrics: StrategyMetrics;
  simulatedPrice: number;
  currentPnL: number;
  spot: number;
};

function formatMoney(n: number): string {
  const sign = n >= 0 ? "" : "-";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
}

function riskBadge(metrics: StrategyMetrics): { label: string; className: string } {
  if (metrics.isUnlimitedLoss) return { label: "High", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" };
  const absLoss = Math.abs(metrics.maxLoss);
  if (absLoss > 2000) return { label: "High", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" };
  if (absLoss > 500) return { label: "Medium", className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" };
  return { label: "Low", className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400" };
}

export function MetricsPanel({
  metrics,
  simulatedPrice,
  currentPnL,
  spot,
}: MetricsPanelProps) {
  const badge = riskBadge(metrics);

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
        Key metrics
      </div>

      <div className="grid gap-3 text-sm">
        <div className="flex justify-between">
          <span className="text-zinc-500 dark:text-zinc-400">Max profit</span>
          <span className="font-medium text-emerald-600 dark:text-emerald-400">
            {metrics.isUnlimitedProfit ? "Unlimited" : formatMoney(metrics.maxProfit)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500 dark:text-zinc-400">Max loss</span>
          <span className="font-medium text-red-600 dark:text-red-400">
            {metrics.isUnlimitedLoss ? "Unlimited" : formatMoney(metrics.maxLoss)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500 dark:text-zinc-400">Net premium</span>
          <span className="font-medium">
            {metrics.netPremium >= 0 ? "Credit " : "Debit "}
            {formatMoney(Math.abs(metrics.netPremium))}
          </span>
        </div>
        {metrics.riskRewardRatio != null && (
          <div className="flex justify-between">
            <span className="text-zinc-500 dark:text-zinc-400">Risk/Reward</span>
            <span className="font-medium">{metrics.riskRewardRatio.toFixed(2)}</span>
          </div>
        )}
        {metrics.breakEvens.length > 0 && (
          <div className="flex flex-col gap-1">
            <span className="text-zinc-500 dark:text-zinc-400">Break-even(s)</span>
            <span className="font-medium">
              {metrics.breakEvens.map((be) => `$${be}`).join(", ")}
            </span>
          </div>
        )}
      </div>

      <div className="border-t border-zinc-200 pt-3 dark:border-zinc-700">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">At simulated price</span>
          <span className="font-medium">{formatMoney(simulatedPrice)}</span>
        </div>
        <div className="mt-1 flex justify-between">
          <span className="text-zinc-500 dark:text-zinc-400">PnL</span>
          <span
            className={`font-semibold ${
              currentPnL >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
            }`}
          >
            {formatMoney(currentPnL)}
          </span>
        </div>
        {spot > 0 && Math.abs(metrics.netPremium) > 0 && (
          <div className="mt-1 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Return %</span>
            <span>
              {((currentPnL / Math.abs(metrics.netPremium)) * 100).toFixed(1)}%
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-200 pt-3 dark:border-zinc-700">
        <span className="text-zinc-500 dark:text-zinc-400">Risk</span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${badge.className}`}>
          {badge.label}
        </span>
      </div>
    </div>
  );
}
