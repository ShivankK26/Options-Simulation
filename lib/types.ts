export type OptionLeg = {
  type: "call" | "put";
  position: "long" | "short";
  strike: number;
  premium: number;
  quantity: number;
};

export type StrategyTemplate = {
  id: string;
  name: string;
  legs: OptionLeg[];
};
