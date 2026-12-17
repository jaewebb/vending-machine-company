import { Field as BaseField } from "@base-ui/react/field";
import type { ReactNode } from "react";

interface FieldProps {
  children: ReactNode;
  description?: string;
  displayRow?: boolean;
  error?: string;
  label: string;
  nativeLabel?: boolean;
  required?: boolean;
}

export function Field({
  children,
  description,
  displayRow = false,
  error,
  label,
  nativeLabel = true,
  required,
  ...props
}: FieldProps & BaseField.Root.Props) {
  return (
    <BaseField.Root
      className={`flex ${displayRow ? "flex-row items-center" : "flex-col items-start"} gap-2 w-full text-input-foreground data-invalid:text-input-error-foreground`}
      {...props}
    >
      <BaseField.Label nativeLabel={nativeLabel} render={nativeLabel ? undefined : <div />}>
        {label}
        {required ? " *" : ""}
      </BaseField.Label>

      {children}

      <BaseField.Error className="text-sm text-input-error-foreground" match="valueMissing">
        {error ?? "Value is required"}
      </BaseField.Error>

      <BaseField.Error className="text-sm text-input-error-foreground" match="customError" />

      {description && (
        <BaseField.Description className="text-slate-700">{description}</BaseField.Description>
      )}
    </BaseField.Root>
  );
}
