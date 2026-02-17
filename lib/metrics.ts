import type { OptionLeg } from "./types";
import { calculateStrategyPnL } from "./payoff";

const DEFAULT_RANGE_MULTIPLIER = { min: 0.5, max: 1.5 };

export function generatePriceRange(
  spot: number,
  legs: OptionLeg[],
  multiplier = DEFAULT_RANGE_MULTIPLIER
): number[] {
  const strikes = legs.flatMap((l) => [l.strike]);
  const minStrike = Math.min(...strikes, spot * multiplier.min);
  const maxStrike = Math.max(...strikes, spot * multiplier.max);
  const padding = Math.max(200, (maxStrike - minStrike) * 0.1);
  const min = Math.floor(minStrike - padding);
  const max = Math.ceil(maxStrike + padding);
  const step = Math.max(10, Math.round((max - min) / 150));
  const prices: number[] = [];
  for (let p = min; p <= max; p += step) {
    prices.push(p);
  }
  if (prices[prices.length - 1] !== max) prices.push(max);
  return prices;
}

export type StrategyMetrics = {
  maxProfit: number;
  maxLoss: number;
  breakEvens: number[];
  netPremium: number;
  riskRewardRatio: number | null;
  isUnlimitedProfit: boolean;
  isUnlimitedLoss: boolean;
  pnlCurve: { price: number; pnl: number }[];
};

export function calculateMetrics(
  spot: number,
  legs: OptionLeg[]
): StrategyMetrics {
  const prices = generatePriceRange(spot, legs);
  const pnlCurve = prices.map((price) => ({
    price,
    pnl: calculateStrategyPnL(price, legs),
  }));

  const pnls = pnlCurve.map((d) => d.pnl);
  const maxProfit = Math.max(...pnls);
  const maxLoss = Math.min(...pnls);

  // Break-evens: where curve crosses 0 (linear interpolation between points)
  const breakEvens: number[] = [];
  for (let i = 0; i < pnlCurve.length - 1; i++) {
    const a = pnlCurve[i];
    const b = pnlCurve[i + 1];
    if ((a.pnl <= 0 && b.pnl >= 0) || (a.pnl >= 0 && b.pnl <= 0)) {
      if (a.pnl === b.pnl) {
        breakEvens.push((a.price + b.price) / 2);
      } else {
        const t = (0 - a.pnl) / (b.pnl - a.pnl);
        breakEvens.push(a.price + t * (b.price - a.price));
      }
    }
  }

  // Net premium: sum of (premium * qty) with sign: long = debit, short = credit
  const netPremium = legs.reduce((sum, leg) => {
    const cash = leg.premium * leg.quantity;
    return sum + (leg.position === "long" ? -cash : cash);
  }, 0);

  // Risk/reward: only when both max loss and max profit are finite
  const isUnlimitedProfit = !Number.isFinite(maxProfit) || maxProfit > 1e10;
  const isUnlimitedLoss = !Number.isFinite(maxLoss) || maxLoss < -1e10;
  const absLoss = Math.abs(maxLoss);
  const riskRewardRatio =
    absLoss > 0 && Number.isFinite(maxProfit) && maxProfit >= 0
      ? maxProfit / absLoss
      : null;

  return {
    maxProfit,
    maxLoss,
    breakEvens: [...new Set(breakEvens.map((x) => Math.round(x)))],
    netPremium,
    riskRewardRatio,
    isUnlimitedProfit,
    isUnlimitedLoss,
    pnlCurve,
  };
}
