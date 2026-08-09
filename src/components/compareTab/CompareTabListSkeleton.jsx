//! src/components/compareTab/CompareTabListSkeleton.jsx

export default function CompareListLoading() {
  return (
    <section className="bg-neutral-800 rounded-xl border border-neutral-600/60 p-4 mt-4 animate-pulse">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex gap-5 items-center">
          <div className="h-4 w-24 rounded bg-neutral-700" />
          <div className="h-4 w-36 rounded bg-neutral-700" />
        </div>
        <div className="h-4 w-20 rounded bg-neutral-700" />
      </div>

      <div className="mt-4 space-y-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-neutral-700/80 p-3 border border-neutral-600/50 rounded-lg"
          >
            <div className="flex items-center gap-5">
              <div className="w-6 h-6 rounded-full bg-neutral-700" />
              <div className="space-y-2">
                <div className="h-4 w-16 rounded bg-neutral-700" />
                <div className="h-3 w-24 rounded bg-neutral-700/70" />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="space-y-2 text-right">
                <div className="h-4 w-20 rounded bg-neutral-700" />
                <div className="h-3 w-16 rounded bg-neutral-700/70" />
              </div>
              <div className="h-10 w-10 rounded-md bg-neutral-700" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
