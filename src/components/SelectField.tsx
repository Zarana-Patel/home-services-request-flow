import React from "react";

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: string[];
  placeholder: string;
};

export function SelectField({ label, error, options, placeholder, ...props }: Props) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-800">{label}</label>
      <select
        {...props}
        className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition ${
          error ? "border-red-500" : "border-gray-300 focus:border-black"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <p className="mt-1 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}