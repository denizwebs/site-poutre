import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

export function Select({ label, children, className = "", ...props }: SelectProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase text-white/45">{label}</span>
      <select
        className={`min-h-11 w-full rounded-lg border border-white/10 bg-[#0a0d12] px-3 text-sm text-white outline-none transition focus:border-cyanx/45 ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
