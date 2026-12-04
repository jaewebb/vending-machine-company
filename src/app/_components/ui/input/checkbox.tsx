"use client";

import { useId } from "react";
import { tv } from "tailwind-variants";

interface CheckboxProps {
  defaultChecked?: boolean;
  disabled?: boolean;
  id?: string;
  label: string;
  name?: string;
  value?: boolean;
  onChange?: (value: boolean) => void;
}

const checkbox = tv({
  base: "rounded-sm bg-slate/10 py-2",
  variants: {
    disabled: {
      true: "text-disabled",
      false: "text-primary",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

export function Checkbox({
  defaultChecked,
  disabled = false,
  id,
  label,
  name,
  value,
  onChange,
}: CheckboxProps) {
  const uid = useId();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id ?? uid}>{label}</label>
      <input
        checked={value}
        className={checkbox({ disabled })}
        defaultChecked={defaultChecked}
        disabled={disabled}
        id={id ?? uid}
        name={name}
        onChange={onChange ? (e) => onChange(e.target.checked) : undefined}
        type="checkbox"
      />
    </div>
  );
}
