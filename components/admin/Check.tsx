// CSS-only custom checkbox. The white tick is always present; it only becomes
// visible once the coloured background fills in on :checked.
export function Check({
  name,
  defaultChecked,
  label,
  variant = "leaf",
}: {
  name: string;
  defaultChecked?: boolean;
  label?: string;
  variant?: "leaf" | "saffron";
}) {
  const on =
    variant === "saffron"
      ? "peer-checked:border-saffron peer-checked:bg-saffron"
      : "peer-checked:border-leaf peer-checked:bg-leaf";
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-sand/70 select-none">
      <span className="relative inline-flex">
        <input
          type="checkbox"
          name={name}
          defaultChecked={defaultChecked}
          className="peer sr-only"
        />
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-md border-2 border-sand/35 bg-white transition-colors duration-150 ease-out peer-focus-visible:ring-2 peer-focus-visible:ring-saffron/40 ${on}`}
        >
          <svg
            className="h-3 w-3 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
