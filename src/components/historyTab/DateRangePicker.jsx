//! src/components/historyTab/DateRangePicker.jsx

export default function DateRangePicker({ activePeriod, periods, onChange }) {
  return (
    <div className="flex bg-neutral-800 rounded-xl w-full sm:w-fit border border-neutral-700">
      {periods.map((period) => (
        <button
          key={period}
          type="button"
          onClick={() => onChange(period)}
          className={`font-bold uppercase py-3 px-4 rounded-md text-neutral-300 cursor-pointer focus-visible:outline-none border border-transparent focus-visible:border-accent-500 w-full ${activePeriod === period ? "bg-neutral-600/45" : ""}`}
        >
          {period}
        </button>
      ))}
    </div>
  );
}
