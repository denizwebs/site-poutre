import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  suffix?: string;
}

export function Input({ label, suffix, className = "", ...props }: InputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase text-white/45">{label}</span>
      <span className="flex items-center rounded-lg border border-white/10 bg-black/25 px-3 transition focus-within:border-cyanx/45 focus-within:shadow-[0_0_28px_rgba(125,231,255,0.12)]">
        <input
          className={`min-h-11 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25 ${className}`}
          {...props}
        />
        {suffix ? <span className="ml-2 text-xs text-white/40">{suffix}</span> : null}
      </span>
    </label>
  );
}
