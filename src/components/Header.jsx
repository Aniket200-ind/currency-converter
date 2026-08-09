import { useCurrencyStore } from "../store/useCurrencyStore";

function Header() {
  const currencies = useCurrencyStore((state) => state.currencies);
  const isLoading = useCurrencyStore((state) => state.isLoading);

  return (
    <header className="w-full bg-neutral-900 flex justify-between items-center p-4">
      <div>
        <img src="/logo.svg" alt="FX Checker" className="w-28 sm:w-full" />
      </div>
      <div className="text-[10px] sm:text-xs uppercase">
        <span className="text-neutral-400">
          {isLoading ? "--" : currencies.length} currencies
        </span>

        <span className="text-neutral-500"> · EOD · </span>

        <span className="text-neutral-500">ECB data</span>
      </div>
    </header>
  );
}

export default Header;
