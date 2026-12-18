import type { InputHTMLAttributes, ReactNode } from "react";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "prefix"> {
  label?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  prefix?: ReactNode;
  containerClassName?: string;
}

export function Field({
  label,
  hint,
  error,
  optional,
  prefix,
  id,
  containerClassName = "",
  ...rest
}: FieldProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={containerClassName}>
      {label && (
        <label htmlFor={inputId} className="block text-[15px] font-bold text-ink mb-1.5">
          {label}
          {optional && <span className="font-normal text-muted"> optional</span>}
        </label>
      )}
      <div
        className={`flex items-center h-[46px] border bg-white ${
          error ? "border-error" : "border-field"
        }`}
      >
        {prefix && <span className="pl-3 text-ink text-base">{prefix}</span>}
        <input
          id={inputId}
          className="w-full h-full px-3 text-base text-ink placeholder:text-muted outline-none bg-transparent"
          {...rest}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-[13px] text-error flex items-center gap-1">
          <span aria-hidden>✕</span> {error}
        </p>
      )}
      {!error && hint && <p className="mt-1.5 text-[13px] text-muted">{hint}</p>}
    </div>
  );
}
