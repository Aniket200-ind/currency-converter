//! src/components/historyTab/HistoryTabSkeleton.jsx

const PULSE = "animate-pulse bg-neutral-700/50 rounded";

export function HistoryTabSkeleton() {
  return (
    <section className="mt-4 space-y-5" aria-busy="true" aria-live="polite">
      {/* Card grid skeleton */}
      <div className="grid grid-cols-4 gap-y-5 gap-x-2 sm:gap-x-4 sm:grid-cols-6">
        {["Open", "Last", "Change", "% Change"].map((label) => (
          <div
            key={label}
            className="col-span-2 sm:col-span-1 bg-neutral-800 rounded-xl w-full py-2 px-6 border border-neutral-700 flex flex-col justify-center items-start gap-2"
          >
            <h2 className="uppercase text-sm text-neutral-600 tracking-wider">
              {label}
            </h2>
            <div className={`${PULSE} h-6 w-16`} />
          </div>
        ))}
        <div className="col-span-4 sm:col-span-2 flex sm:items-end sm:justify-end">
          <div className={`${PULSE} h-11 w-full sm:w-[280px] rounded-xl`} />
        </div>
      </div>

      {/* Chart card skeleton */}
      <div className="mt-4 bg-neutral-800 rounded-2xl border border-neutral-600/40 p-4">
        <div className="flex items-center justify-between mb-2">
          <div className={`${PULSE} h-4 w-20`} />
          <div className={`${PULSE} h-4 w-32`} />
        </div>

        <div className="relative h-[300px] w-full overflow-hidden rounded-xl flex items-center justify-center">
          {/* faux gridlines, matching CartesianGrid */}
          <div className="absolute inset-0 flex flex-col justify-between py-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="border-t border-dashed border-neutral-700/60 w-full"
              />
            ))}
          </div>

          {/* accented spinner */}
          <svg
            className="relative w-9 h-9 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="rgb(64,64,64)"
              strokeWidth="3"
            />
            <path
              d="M12 2a10 10 0 0 1 10 10"
              stroke="var(--color-accent-500)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
