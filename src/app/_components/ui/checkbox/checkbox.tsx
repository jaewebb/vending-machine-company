"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check } from "lucide-react";

interface CheckboxProps {
  label?: string;
}

function Box(props: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      className={`
        flex shrink-0 w-4 h-4 justify-center items-center
        border border-input-foreground rounded-sm
        data-disabled:cursor-not-allowed data-disabled:border-gray-200 data-disabled:bg-gray-100
        focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-input-foreground focus-visible:outline-offset-2
      `}
      {...props}
    >
      <BaseCheckbox.Indicator className="flex text-input-foreground data-unchecked:hidden">
        <Check size="14" />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}

export function Checkbox({ label, ...props }: CheckboxProps & BaseCheckbox.Root.Props) {
  return label ? (
    /* biome-ignore lint/a11y/noLabelWithoutControl: the label is associated with the input */
    <label className="flex items-center gap-2">
      <Box {...props} />
      {label}
    </label>
  ) : (
    <Box {...props} />
  );
}
