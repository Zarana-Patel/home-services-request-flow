import React from "react";

type Props = {
  number: number;
  label: string;
  active: boolean;
};

export function StepBadge({ number, label, active }: Props) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold ${
          active ? "border-black bg-black text-white" : "border-gray-300 bg-white text-gray-600"
        }`}
      >
        {number}
      </div>
      <span className={`text-sm ${active ? "font-semibold text-black" : "text-gray-500"}`}>
        {label}
      </span>
    </div>
  );
}