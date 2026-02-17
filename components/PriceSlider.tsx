"use client";

type PriceSliderProps = {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  label?: string;
};

export function PriceSlider({
  min,
  max,
  value,
  onChange,
  label = "Simulated price",
}: PriceSliderProps) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {label}
        </span>
        <span className="font-mono text-sm font-semibold text-zinc-800 dark:text-zinc-200">
          ${value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-blue-600 dark:bg-zinc-700"
      />
      <div className="mt-1 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span>${min}</span>
        <span>${max}</span>
      </div>
    </div>
  );
}
