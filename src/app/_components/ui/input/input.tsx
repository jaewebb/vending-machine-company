"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import type { ReactNode } from "react";
import { tv } from "tailwind-variants";

interface InputProps {
  height?: "sm" | "md";
  icon?: ReactNode;
  label?: string;
  labelSrOnly?: boolean;
}

const input = tv({
  base: `
    text-input-foreground bg-input w-full
    border border-input-foreground
    px-4 py-2 rounded-sm placeholder:text-slate-600
    focus:outline-solid focus:outline-2 focus:outline-input-foreground focus:outline-offset-1
    data-invalid:text-input-error-foreground data-invalid:bg-input-error data-invalid:placeholder:text-input-error-foreground data-invalid:border-input-error-foreground
    data-disabled:text-input-disabled-foreground data-disabled:bg-input-disabled data-disabled:border-input-disabled-foreground data-disabled:cursor-not-allowed
  `,
  variants: {
    height: {
      sm: "px-3 text-sm",
      md: "px-4",
    },
  },
  defaultVariants: { height: "md" },
});

export function Input({
  height = "md",
  icon,
  label,
  labelSrOnly,
  ...props
}: InputProps & BaseInput.Props) {
  return (
    <div className="flex items-center gap-2 w-full">
      {(!label || labelSrOnly) && icon}
      {label ? (
        /* biome-ignore lint/a11y/noLabelWithoutControl: the label is associated with the input */
        <label className="flex flex-col self-start gap-2 w-full text-input-foreground">
          <span className={`flex items-center gap-2${labelSrOnly ? " sr-only" : ""}`}>
            {!labelSrOnly && icon}
            {label}
            {props.required && " *"}
          </span>
          <BaseInput className={input({ height })} {...props} />
        </label>
      ) : (
        <BaseInput className={input({ height })} {...props} />
      )}
    </div>
  );
}
