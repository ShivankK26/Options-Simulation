import type { StrategyTemplate } from "./types";

const spot = 3000; // default reference for template strikes

export const STRATEGY_TEMPLATES: StrategyTemplate[] = [
  {
    id: "long-call",
    name: "Long Call",
    legs: [
      { type: "call", position: "long", strike: 3200, premium: 150, quantity: 1 },
    ],
  },
  {
    id: "long-put",
    name: "Long Put",
    legs: [
      { type: "put", position: "long", strike: 2800, premium: 120, quantity: 1 },
    ],
  },
  {
    id: "short-put",
    name: "Short Put",
    legs: [
      { type: "put", position: "short", strike: 2800, premium: 120, quantity: 1 },
    ],
  },
  {
    id: "bull-call-spread",
    name: "Bull Call Spread",
    legs: [
      { type: "call", position: "long", strike: 3000, premium: 200, quantity: 1 },
      { type: "call", position: "short", strike: 3400, premium: 80, quantity: 1 },
    ],
  },
  {
    id: "bear-put-spread",
    name: "Bear Put Spread",
    legs: [
      { type: "put", position: "long", strike: 3200, premium: 180, quantity: 1 },
      { type: "put", position: "short", strike: 2800, premium: 90, quantity: 1 },
    ],
  },
  {
    id: "iron-condor",
    name: "Iron Condor",
    legs: [
      { type: "put", position: "short", strike: 2600, premium: 60, quantity: 1 },
      { type: "put", position: "long", strike: 2400, premium: 30, quantity: 1 },
      { type: "call", position: "short", strike: 3400, premium: 70, quantity: 1 },
      { type: "call", position: "long", strike: 3600, premium: 35, quantity: 1 },
    ],
  },
  {
    id: "collar",
    name: "Collar",
    legs: [
      { type: "put", position: "long", strike: 2800, premium: 100, quantity: 1 },
      { type: "call", position: "short", strike: 3400, premium: 95, quantity: 1 },
    ],
  },
];

export function getTemplateById(id: string): StrategyTemplate | undefined {
  return STRATEGY_TEMPLATES.find((t) => t.id === id);
}
