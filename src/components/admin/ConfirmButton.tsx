"use client";
import type { ComponentProps } from "react";

/** Submit button that asks for confirmation first (used for destructive admin actions). */
export function ConfirmButton({ message, children, ...props }: { message: string } & ComponentProps<"button">) {
  return (
    <button {...props} type="submit" onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
