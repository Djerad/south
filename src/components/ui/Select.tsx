import type { SelectHTMLAttributes } from "react";

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "className"> {
  label?: string;
  containerClassName?: string;
}

export function Select({ label, id, containerClassName = "", children, ...rest }: SelectProps) {
  const selectId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={containerClassName}>
      {label && (
        <label htmlFor={selectId} className="block text-[15px] font-bold text-ink mb-1.5">
          {label}
        </label>
      )}
      <div className="relative h-[46px] border border-field bg-white">
        <select
          id={selectId}
          className="w-full h-full px-3 pr-9 text-base text-ink bg-transparent outline-none appearance-none"
          {...rest}
        >
          {children}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3"
        >
          <path d="M2 5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
