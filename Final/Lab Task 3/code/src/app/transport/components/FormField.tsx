import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  type?: string;
  options?: string[];
  placeholder?: string;
  error?: string;
  touched: boolean;
  extra?: ReactNode;
  onChange: (name: string, value: string) => void;
  onBlur: (name: string) => void;
};

// Full class names, chosen by state (never built with ${})
const inputStyles = {
  normal:
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500",
  error:
    "w-full rounded-md border border-red-500 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-red-500",
  valid:
    "w-full rounded-md border border-green-500 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500",
};

export default function FormField({
  label,
  name,
  value,
  type = "text",
  options,
  placeholder,
  error,
  touched,
  extra,
  onChange,
  onBlur,
}: FormFieldProps) {
  const showError = touched && Boolean(error);
  const state = showError ? "error" : touched ? "valid" : "normal";

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label htmlFor={name} className="text-sm font-medium text-gray-700">
          {label}
        </label>
        {extra}
      </div>

      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          aria-invalid={showError}
          onChange={(e) => onChange(name, e.target.value)}
          onBlur={() => onBlur(name)}
          className={inputStyles[state]}
        >
          <option value="">{placeholder ?? "Select"}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          aria-invalid={showError}
          onChange={(e) => onChange(name, e.target.value)}
          onBlur={() => onBlur(name)}
          className={inputStyles[state]}
        />
      )}

      {showError && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}