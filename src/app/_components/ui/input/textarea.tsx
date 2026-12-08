"use client";

import { Field } from "@base-ui/react/field";
import type { ReactNode } from "react";
import { tv } from "tailwind-variants";

interface TextAreaProps {
  description?: string;
  error?: string;
  height?: "sm" | "md";
  icon?: ReactNode;
  label: string;
}

const textArea = tv({
  base: `
    rounded-sm
  text-input-foreground bg-input border border-input-foreground
  data-invalid:text-input-error-foreground data-invalid:bg-input-error data-invalid:border-input-error-foreground
  data-disabled:text-input-disabled-foreground data-disabled:bg-input-disabled data-disabled:border-input-disabled-foreground data-disabled:cursor-not-allowed
  `,
  variants: {
    height: {
      sm: "h-16 px-3 text-sm",
      md: "h-20 px-4",
    },
  },
  defaultVariants: {
    height: "md",
  },
});

export function TextArea({
  description,
  error,
  height,
  icon,
  label,
  ...props
}: TextAreaProps & Field.Control.Props) {
  return (
    <Field.Root className="flex flex-col gap-2">
      <Field.Label className="flex items-center gap-2">
        {icon}
        {label}
      </Field.Label>
      <Field.Control className={textArea({ height })} render={<textarea rows={4} />} {...props} />
      {description && <Field.Description>{description}</Field.Description>}
      {error && <Field.Error />}
    </Field.Root>
  );
}
