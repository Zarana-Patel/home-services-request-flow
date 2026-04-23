import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const base = "rounded-2xl px-5 py-3 text-sm font-semibold transition";
  const styles =
    variant === "primary"
      ? "bg-black text-white hover:opacity-90 disabled:opacity-60"
      : "border border-gray-300 text-gray-700 disabled:opacity-50";

  return <button {...props} className={`${base} ${styles} ${className}`} />;
}