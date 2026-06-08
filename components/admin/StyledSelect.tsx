import type { ReactNode } from "react";

// Native <select> styled to match the admin, with a custom chevron.
export function StyledSelect({
  name,
  defaultValue,
  children,
  className = "",
}: {
  name: string;
  defaultValue?: string | number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="relative">
      <select
        name={name}
        defaultValue={defaultValue}
        className={`w-full cursor-pointer appearance-none rounded-lg border border-sand/25 bg-white px-3 py-2 pr-9 text-sm text-cream outline-none transition-colors duration-150 hover:border-sand/40 focus:border-saffron/70 ${className}`}
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-sand/60"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
