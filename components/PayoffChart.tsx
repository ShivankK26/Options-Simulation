"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  ReferenceDot,
} from "recharts";
import type { OptionLeg } from "@/lib/types";
import type { StrategyMetrics } from "@/lib/metrics";

type PayoffChartProps = {
  metrics: StrategyMetrics;
  spot: number;
  simulatedPrice: number;
  currentPnL: number;
};

export function PayoffChart({
  metrics,
  spot,
  simulatedPrice,
  currentPnL,
}: PayoffChartProps) {
  const { pnlCurve } = metrics;

  return (
    <div className="h-[380px] w-full rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        Payoff at expiry
      </div>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          data={pnlCurve}
          margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="currentColor"
            className="opacity-20"
          />
          <XAxis
            dataKey="price"
            type="number"
            domain={["dataMin", "dataMax"]}
            tickFormatter={(v) => `$${v}`}
            stroke="currentColor"
            className="text-xs"
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            stroke="currentColor"
            className="text-xs"
          />
          <Tooltip
            formatter={(value: number) => [`$${value.toFixed(2)}`, "PnL"]}
            labelFormatter={(label) => `Price: $${label}`}
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid var(--border)",
            }}
          />
          <ReferenceLine y={0} stroke="#71717a" strokeDasharray="2 2" />
          <ReferenceLine
            x={spot}
            stroke="#a1a1aa"
            strokeDasharray="2 2"
            label={{ value: "Spot", position: "top" }}
          />
          <Line
            type="monotone"
            dataKey="pnl"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
          <ReferenceDot
            x={simulatedPrice}
            y={currentPnL}
            r={6}
            fill="#22c55e"
            stroke="white"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
