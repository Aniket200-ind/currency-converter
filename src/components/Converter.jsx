//! src/components/Converter.jsx
import { useId, useState } from "react";
import { useCurrencyStore } from "../store/useCurrencyStore";
import { formatAmount, formatEditableAmount } from "../lib/format";

export const Converter = () => {
  const sendId = useId();
  const receiveId = useId();
  const [editing, setEditing] = useState(false);

  const { amount, receiveAmount, setAmount } = useCurrencyStore();

  const displayAmount =  editing || !Number.isFinite(Number(amount)) ? amount : formatEditableAmount(Number(amount))

  return (
    <div>
      <h2 className="uppercase text-sm font-extrabold text-neutral-500 tracking-wider">
        Check the rate
      </h2>
      <section aria-label="Currency converter">
        <Field label="Send" htmlFor={sendId}>
          <input
            id={sendId}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={displayAmount}
            onChange={(e) => setAmount(e.target.value)}
            onFocus={() => setEditing(true)}
            onBlur={() => setEditing(false)}
            className="min-w-0 flex-1 bg-transparent text-[2.5rem] font-bold leading-none tracking-[-0.0125em] tabular-nums outline-none placeholder:text-white md:text-[2rem] lg:text-[2.5rem] text-white"
            placeholder="0.00"
          />
        </Field>
        <Field label="Receive" htmlFor={receiveId}>
          <input
            id={receiveId}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={formatAmount(receiveAmount)}
            className="min-w-0 flex-1 bg-transparent text-[2.5rem] font-bold leading-none tracking-[-0.0125em] tabular-nums outline-none placeholder:text-accent-500 md:text-[2rem] lg:text-[2.5rem]"
            placeholder="0.00"
            readOnly
          />
        </Field>
      </section>
    </div>
  );
};

function Field({ label, htmlFor, children, className = "" }) {
  return (
    <div
      className={`flex min-w-0 flex-col justify-end gap-5 rounded-2xl border border-border-strong bg-neutral-700 p-4 transition-colors focus-within:border-accent-500/60 hover:border-control-border focus-within:hover:border-accent/60 sm:p-5 ${className}`}
    >
      <label
        htmlFor={htmlFor}
        className="block text-sm font-normal uppercase leading-[1.2] tracking-[0.0714em] text-label"
      >
        {label}
      </label>
      <div className="flex items-center justify-between gap-3">{children}</div>
    </div>
  );
}
