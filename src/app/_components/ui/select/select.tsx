"use client";

import { type ComponentPropsWithoutRef, useId } from "react";
import { tv } from "tailwind-variants";

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface SelectOptionGroup {
  id: number;
  label: string;
  options: SelectOption[];
}

export type Option = SelectOption | SelectOptionGroup;

function isOptionGroup(option: Option): option is SelectOptionGroup {
  return "options" in option && Array.isArray(option.options);
}

interface SelectProps {
  error?: string;
  height?: "sm" | "md";
  id?: string;
  kind?: "default" | "error"
  label: string;
  name?: string;
  options: Array<Option>;
  selectOptionValue?: "" | -1;
  value?: string | number;
}

const select = tv({
  base: "rounded-sm py-2   text-input-primary-foreground",
  variants: {
    height: {
      sm: "px-3 text-sm",
      md: "px-4",
    },
    kind: {
      default: "border border-input-primary-foreground bg-input-primary",
      error: "border border-input-error-foreground bg-input-error",
    }
  },
  defaultVariants: {
    kind: "default",
    height: "md",
  },
});

export function Select({
  error,
  height = "md",
  id,
  kind,
  label,
  name,
  options,
  required,
  selectOptionValue = "",
  value,
  ...rest
}: SelectProps & ComponentPropsWithoutRef<"select">) {
  const uid = useId();

  return (
    <div className="flex flex-col self-start gap-2 w-full"> 
      <label htmlFor={id ?? uid}>{label} {required && <span>*</span>}</label>
      <select className={select({ height, kind })} id={id ?? uid} name={name} value={value} {...rest}>
        <option disabled={true} value={selectOptionValue}>
          Select
        </option>
        {options.map((option) => {
          if (isOptionGroup(option)) {
            return (
              <optgroup key={`${option.label}-${option.id}`} label={option.label}>
                {option.options.map((o) => (
                  <option disabled={o.disabled} key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            );
          }

          return (
            <option disabled={option.disabled} key={option.value} value={option.value}>
              {option.label}
            </option>
          );
        })}
      </select>
      {error && <span className="text-input-error-foreground">{error}</span>}
    </div>
  );
}
