export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label = 'Quantity',
}) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(Math.min(max, value + 1))

  return (
    <div className="inline-flex items-center gap-2" role="group" aria-label={label}>
      <button
        type="button"
        onClick={decrease}
        disabled={value <= min}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-ink-900/15 bg-white text-lg font-medium text-ink-900 transition hover:bg-mist-100 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-[2rem] text-center text-sm font-semibold tabular-nums text-ink-900">
        {value}
      </span>
      <button
        type="button"
        onClick={increase}
        disabled={value >= max}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-ink-900/15 bg-white text-lg font-medium text-ink-900 transition hover:bg-mist-100 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
