"use client";

import { useId } from "react";
import { tv } from "tailwind-variants";

interface NumberInputProps {
  disabled?: boolean;
  id?: string;
  label: string;
  max?: number;
  min?: number;
  name?: string;
  placeholder?: string;
  required?: boolean;
  size?: "sm" | "md";
  value?: number;
  onBlur?: (value: number) => void;
  onChange?: (value: number) => void;
  onFocus?: (value: number) => void;
}

const numberInput = tv({
  base: "rounded-sm py-2 bg-input-primary text-input-primary-foreground",
  variants: {
    size: {
      sm: "px-3 text-sm",
      md: "px-4",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export function NumberInput({
  disabled = false,
  id,
  label,
  max,
  min,
  name,
  placeholder,
  required = false,
  size = "md",
  value,
  onBlur,
  onChange,
  onFocus,
}: NumberInputProps) {
  const uid = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id ?? uid}>{label}</label>
      <input
        className={numberInput({ size })}
        disabled={disabled}
        id={id ?? uid}
        max={max}
        min={min}
        name={name}
        onBlur={onBlur ? (e) => onBlur(e.target.valueAsNumber) : undefined}
        onChange={onChange ? (e) => onChange(e.target.valueAsNumber) : undefined}
        onFocus={onFocus ? (e) => onFocus(e.target.valueAsNumber) : undefined}
        placeholder={placeholder}
        required={required}
        type="number"
        value={value}
      />
    </div>
  );
}
