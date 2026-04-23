import React from "react";

type Props = {
  label: string;
  value: string;
};

export function ReviewRow({ label, value }: Props) {
  return (
    <div className="flex flex-col gap-1 border-b border-gray-100 py-3 sm:flex-row sm:items-start sm:justify-between">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900 sm:max-w-[60%] sm:text-right">
        {value || "—"}
      </span>
    </div>
  );
}