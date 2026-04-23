import React from "react";

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function TextareaField({ label, error, ...props }: Props) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-800">{label}</label>
      <textarea
        {...props}
        className={`min-h-[120px] w-full rounded-2xl border px-4 py-3 text-sm outline-none transition ${
          error ? "border-red-500" : "border-gray-300 focus:border-black"
        }`}
      />
      {error ? <p className="mt-1 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}