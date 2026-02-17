import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-100 px-4 dark:bg-zinc-950">
      <main className="max-w-lg text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Options Strategy Lab
        </h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
          Interactive simulator for crypto options. Pick a strategy, adjust strikes and premiums, and see the payoff at expiry.
        </p>
        <Link
          href="/strategy"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
        >
          Open Strategy Builder
        </Link>
      </main>
    </div>
  );
}
