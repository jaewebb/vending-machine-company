"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown, ChevronsUpDown, ChevronUp } from "lucide-react";
import { Fragment } from "react";
import { tv } from "tailwind-variants";
import styles from "./select.module.css";

export interface SelectOption<Value = string | number> {
  label: string;
  value: Value;
}

export interface SelectOptionGroup {
  label: string;
  items: Array<SelectOption>;
}

interface SelectProps {
  height?: "sm" | "md";
  label?: string;
}

const select = tv({
  base: `
    flex items-center justify-between py-2 rounded-sm border text-input-foreground bg-input border-input-foreground
    whitespace-nowrap select-none data-pressed:bg-white
    not-data-disabled:hover:bg-slate-100 not-data-disabled:active:bg-select-disabled-foreground
    data-disabled:text-input-disabled-foreground data-disabled:bg-input-disabled data-disabled:border-input-disabled-foreground data-disabled:cursor-not-allowed
    focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-input-foreground focus-visible:outline-offset-1
    data-invalid:text-input-error-foreground data-invalid:bg-input-error data-invalid:border-input-error-foreground data-invalid:hover:bg-white
  `,
  variants: {
    height: {
      sm: "px-3 text-sm",
      md: "px-4",
    },
  },
  defaultVariants: {
    height: "md",
  },
});

const popup = tv({
  base: ["rounded-sm border border-input-foreground bg-input shadow-lg", styles.Popup],
});

const item = tv({
  base: [
    "grid gap-3 pl-2 py-2 select-none items-center data-highlighted:bg-slate-900 data-highlighted:text-white",
    styles.Item,
  ],
});

const scrollArrow = tv({
  base: ["w-full bg-input text-center h-4 flex justify-center items-center", styles.ScrollArrow],
});

export function Select<
  Value extends string | number,
  Multiple extends boolean | undefined = false,
>({
  height,
  label,
  options,
  ...props
}: SelectProps & { options: Array<SelectOption> } & BaseSelect.Root.Props<Value, Multiple>) {
  const iconSize = height === "md" ? "20" : "16";

  return (
    <div className="flex flex-col self-start gap-2 w-full">
      <BaseSelect.Root items={options} {...props}>
        {label && (
          <BaseSelect.Label>
            {label}
            {props.required ? " *" : ""}
          </BaseSelect.Label>
        )}
        <BaseSelect.Trigger className={select({ height })}>
          <BaseSelect.Value
            className="data-valid:text-input-foreground data-invalid:text-input-error-foreground"
            placeholder="Select"
          />
          <BaseSelect.Icon>
            <ChevronsUpDown size={iconSize} />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className={"select-none"} sideOffset={4}>
            <BaseSelect.Popup className={popup()}>
              <BaseSelect.ScrollUpArrow className={scrollArrow()}>
                <ChevronUp size={iconSize} />
              </BaseSelect.ScrollUpArrow>
              <BaseSelect.List className="overflow-y-auto py-2">
                {options.map(({ label, value }) => (
                  <BaseSelect.Item className={item()} key={label} value={value}>
                    <BaseSelect.ItemIndicator className={styles.ItemIndicator}>
                      <Check size={iconSize} />
                    </BaseSelect.ItemIndicator>
                    <BaseSelect.ItemText className={styles.ItemText}>{label}</BaseSelect.ItemText>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.List>
              <BaseSelect.ScrollDownArrow className={scrollArrow()}>
                <ChevronDown size={iconSize} />
              </BaseSelect.ScrollDownArrow>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    </div>
  );
}

export function SelectGrouped<
  Value extends string | number,
  Multiple extends boolean | undefined = false,
>({
  height,
  label,
  options,
  ...props
}: SelectProps & { options: Array<SelectOptionGroup> } & BaseSelect.Root.Props<Value, Multiple>) {
  const iconSize = height === "md" ? "20" : "16";

  return (
    <div className="flex flex-col self-start gap-2 w-full">
      <BaseSelect.Root items={options.flatMap((group) => group.items)} {...props}>
        {label && (
          <BaseSelect.Label>
            {label}
            {props.required ? " *" : ""}
          </BaseSelect.Label>
        )}
        <BaseSelect.Trigger className={select({ height })}>
          <BaseSelect.Value
            className="data-valid:text-input-foreground data-invalid:text-input-error-foreground"
            placeholder="Select"
          />
          <BaseSelect.Icon>
            <ChevronsUpDown size={iconSize} />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className={styles.Positioner} sideOffset={4}>
            <BaseSelect.Popup className={popup()}>
              <BaseSelect.ScrollUpArrow className={scrollArrow()}>
                <ChevronUp size={iconSize} />
              </BaseSelect.ScrollUpArrow>
              <BaseSelect.List className="overflow-y-auto py-2">
                {options.map((g, index) => (
                  <Fragment key={g.label}>
                    <BaseSelect.Group className="pb-2 last:pb-0">
                      <BaseSelect.GroupLabel className="pl-4 py-2 text-slate-700 select-none">
                        {g.label}
                      </BaseSelect.GroupLabel>
                      {g.items.map((groupItem) => (
                        <BaseSelect.Item
                          className={item()}
                          key={groupItem.value}
                          value={groupItem.value}
                        >
                          <BaseSelect.ItemIndicator className={styles.ItemIndicator}>
                            <Check size={iconSize} />
                          </BaseSelect.ItemIndicator>
                          <BaseSelect.ItemText className={styles.ItemText}>
                            {groupItem.label}
                          </BaseSelect.ItemText>
                        </BaseSelect.Item>
                      ))}
                    </BaseSelect.Group>
                    {index < options.length - 1 ? (
                      <BaseSelect.Separator className="mx-4 my-1 h-px bg-slate-900" />
                    ) : null}
                  </Fragment>
                ))}
              </BaseSelect.List>
              <BaseSelect.ScrollDownArrow className={scrollArrow()}>
                <ChevronDown size={iconSize} />
              </BaseSelect.ScrollDownArrow>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    </div>
  );
}
