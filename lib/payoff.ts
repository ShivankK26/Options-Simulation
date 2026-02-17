import type { OptionLeg } from "./types";

export function calculateLegPnL(spot: number, leg: OptionLeg): number {
  let intrinsic = 0;

  if (leg.type === "call") {
    intrinsic = Math.max(0, spot - leg.strike);
  }

  if (leg.type === "put") {
    intrinsic = Math.max(0, leg.strike - spot);
  }

  const raw =
    leg.position === "long"
      ? intrinsic - leg.premium
      : leg.premium - intrinsic;

  return raw * leg.quantity;
}

export function calculateStrategyPnL(spot: number, legs: OptionLeg[]): number {
  return legs.reduce((sum, leg) => sum + calculateLegPnL(spot, leg), 0);
}
