// CSS-only switch — works with native form submit (sends "on" when checked).
export function Toggle({
  name,
  defaultChecked,
  label,
}: {
  name: string;
  defaultChecked?: boolean;
  label?: string;
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 select-none">
      <span className="relative inline-block h-6 w-11 shrink-0">
        <input
          type="checkbox"
          name={name}
          defaultChecked={defaultChecked}
          className="peer sr-only"
        />
        <span className="absolute inset-0 rounded-full bg-sand/30 transition-colors duration-200 ease-out peer-checked:bg-leaf peer-focus-visible:ring-2 peer-focus-visible:ring-saffron/50" />
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ease-out peer-checked:translate-x-5" />
      </span>
      {label && <span className="text-sm text-cream">{label}</span>}
    </label>
  );
}
