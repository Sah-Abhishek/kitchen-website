"use client";

import { useFormStatus } from "react-dom";
import type { ReactNode } from "react";

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path
        className="opacity-90"
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Submit button that shows a spinner while its form's server action is running.
 * `useFormStatus` reads the pending state of the nearest enclosing <form>.
 */
export function SubmitButton({
  children,
  className = "",
  pendingText = "Saving…",
  disabled = false,
}: {
  children: ReactNode;
  className?: string;
  pendingText?: string;
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      aria-busy={pending}
      className={`press inline-flex items-center justify-center gap-2 transition-opacity disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {pending && <Spinner />}
      <span>{pending ? pendingText : children}</span>
    </button>
  );
}
