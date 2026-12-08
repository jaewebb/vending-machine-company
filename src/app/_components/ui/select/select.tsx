"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown, ChevronsUpDown, ChevronUp } from "lucide-react";
import React, { useId } from "react";
import { tv } from "tailwind-variants";
import styles from "./select.module.css";

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface SelectOptionGroup {
  label: string;
  items: Array<SelectOption>;
}

interface SelectProps {
  error?: string;
  height?: "sm" | "md";
  id?: string;
  kind?: "default" | "error";
  label: string;
  name?: string;
  selectOptionValue?: "" | -1;
  value?: string | number | null | undefined;
  onValueChange?: (
    value: string | number | null,
    eventDetails: BaseSelect.Root.ChangeEventDetails,
  ) => void;
}

const select = tv({
  base: ["flex items-center justify-between py-2 rounded-sm border border-input-primary-foreground bg-input-primary whitespace-nowrap", styles.Select],
  variants: {
    height: {
      sm: "px-3 text-sm",
      md: "px-4",
    },
  },
  defaultVariants: {
    height: "md",
  }
});

const popup = tv({
  base: ["rounded-sm border border-input-primary-foreground bg-input-primary shadow-lg", styles.Popup],
});

const group = tv({
  base: ["pb-2", styles.Group],
});

const groupLabel = tv({
  base: ["pl-4 py-2 text-slate-700", styles.GroupLabel],
});

const item = tv({
  base: ["grid gap-3 pl-2 py-2", styles.Item],
});

const scrollArrow = tv({
  base: ["w-full bg-input-primary text-center h-4 flex justify-center items-center", styles.ScrollArrow],
});

export function Select({
  height,
  id,
  label,
  name,
  options,
  onValueChange,
  value,
}: SelectProps & { options: Array<SelectOption> }) {
  const uId = useId();

  return (
    <div className="flex flex-col self-start gap-2 w-full">
      <BaseSelect.Root
        id={id ?? uId}
        items={options}
        name={name}
        onValueChange={onValueChange}
        value={value}
      >
        <BaseSelect.Label>{label}</BaseSelect.Label>
        <BaseSelect.Trigger className={select({height})}>
          <BaseSelect.Value className={styles.Value} placeholder="Select" />
          <BaseSelect.Icon>
            <ChevronsUpDown />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className={styles.Positioner} sideOffset={4}>
            <BaseSelect.Popup className={popup()}>
              <BaseSelect.ScrollUpArrow className={scrollArrow()}>
                <ChevronUp />
              </BaseSelect.ScrollUpArrow>
              <BaseSelect.List className="overflow-y-auto py-2">
                {options.map(({ label, value }) => (
                  <BaseSelect.Item className={item()} key={label} value={value}>
                    <BaseSelect.ItemIndicator className={styles.ItemIndicator}>
                      <Check size="14" />
                    </BaseSelect.ItemIndicator>
                    <BaseSelect.ItemText className={styles.ItemText}>{label}</BaseSelect.ItemText>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.List>
              <BaseSelect.ScrollDownArrow className={scrollArrow()}>
                <ChevronDown />
              </BaseSelect.ScrollDownArrow>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    </div>
  );
}

export function SelectGrouped({
  height,
  id,
  label,
  name,
  options,
  onValueChange,
  value,
}: SelectProps & { options: Array<SelectOptionGroup> }) {
  const uId = useId();
  return (
    <div className="flex flex-col self-start gap-2 w-full">
      <BaseSelect.Root
        id={id ?? uId}
        items={options.flatMap((group) => group.items)}
        name={name}
        onValueChange={onValueChange}
        value={value}
      >
        <BaseSelect.Label>{label}</BaseSelect.Label>
        <BaseSelect.Trigger className={select({height})}>
          <BaseSelect.Value className={styles.Value} placeholder="Select" />
          <BaseSelect.Icon>
            <ChevronsUpDown />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className={styles.Positioner} sideOffset={4}>
            <BaseSelect.Popup className={popup()}>
              <BaseSelect.ScrollUpArrow className={scrollArrow()}>
                <ChevronUp />
              </BaseSelect.ScrollUpArrow>
              <BaseSelect.List className="overflow-y-auto py-2">
                {options.map((g, index) => (
                  <React.Fragment key={g.label}>
                    <BaseSelect.Group className={group()}>
                      <BaseSelect.GroupLabel className={groupLabel()}>
                        {g.label}
                      </BaseSelect.GroupLabel>
                      {g.items.map((groupItem) => (
                        <BaseSelect.Item
                          className={item()}
                          key={groupItem.value}
                          value={groupItem.value}
                        >
                          <BaseSelect.ItemIndicator className={styles.ItemIndicator}>
                            <Check />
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
                  </React.Fragment>
                ))}
              </BaseSelect.List>
              <BaseSelect.ScrollDownArrow className={scrollArrow()}>
                <ChevronDown />
              </BaseSelect.ScrollDownArrow>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    </div>
  );
}
