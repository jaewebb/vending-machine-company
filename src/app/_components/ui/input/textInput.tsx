"use client";

import { type ReactNode, useId } from "react";
import { tv } from "tailwind-variants";

interface TextInputProps {
  defaultValue?: string;
  disabled?: boolean;
  error?: string;
  icon?: ReactNode;
  id?: string;
  kind?: "default" | "error";
  label: string;
  labelSrOnly?: boolean;
  minLength?: number;
  name?: string;
  placeholder?: string;
  required?: boolean;
  size?: "sm" | "md";
  type?: "email" | "password" | "tel" | "text" | "url";
  value?: string;
  onBlur?: (value: string) => void;
  onChange?: (value: string) => void;
  onFocus?: (value: string) => void;
}

const textInput = tv({
  base: "rounded-sm py-2 text-input-primary-foreground",
  variants: {
    kind: {
      default: "border border-input-primary-foreground bg-input-primary",
      error: "border border-input-error-foreground bg-input-error",
    },
    size: {
      sm: "px-3 text-sm",
      md: "px-4",
    },
  },
  defaultVariants: {
    kind: "default",
    size: "md",
  },
});

export function TextInput({
  defaultValue,
  disabled = false,
  error,
  icon,
  id,
  kind,
  label,
  labelSrOnly,
  minLength,
  name,
  placeholder,
  required = false,
  size = "md",
  type = "text",
  value,
  onBlur,
  onChange,
  onFocus,
}: TextInputProps) {
  const uid = useId();

  return (
    <div className="flex gap-2 items-center w-full">
      {icon}
      <div className="flex flex-col self-start gap-2 w-full">
        <label
          className={
            labelSrOnly
              ? "sr-only"
              : error
                ? "text-input-error-foreground"
                : "text-input-primary-foreground"
          }
          htmlFor={id ?? uid}
        >
          {label} {required && <span>*</span>}
        </label>
        <input
          className={textInput({ kind, size })}
          defaultValue={defaultValue}
          disabled={disabled}
          id={id ?? uid}
          minLength={minLength}
          name={name}
          onBlur={onBlur ? (e) => onBlur(e.target.value) : undefined}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          onFocus={onFocus ? (e) => onFocus(e.target.value) : undefined}
          placeholder={placeholder}
          type={type}
          value={value}
        />
        {error && <span className="text-input-error-foreground">{error}</span>}
      </div>
    </div>
  );
}
