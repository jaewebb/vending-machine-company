"use client";

import { Button as BaseButton } from "@base-ui/react/button";

import { type ComponentPropsWithoutRef, type ReactNode, useId } from "react";
import { tv } from "tailwind-variants";

interface ButtonProps {
  disabled?: boolean;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  kind?: "default" | "iconOnly" | "transparent" | "disabled";
  label: string;
  labelId?: string;
  size?: "sm" | "md";
  type?: "button" | "submit" | "reset";
}

const button = tv({
  base: "flex justify-center items-center gap-2 rounded-sm transition",
  variants: {
    kind: {
      default: "bg-button-primary hover:bg-button-primary-hover text-button-primary-foreground",
      disabled: "bg-button-primary-disabled text-button-primary-foreground",
      iconOnly: "text-button-primary hover:text-button-primary-hover",
      transparent: "hover:bg-button-transparent-hover",
    },
    size: {
      sm: "text-sm",
      md: "",
    },
  },
  compoundVariants: [
    {
      kind: ["default", "disabled"],
      size: "md",
      class: "px-4 py-2",
    },
    {
      kind: ["default", "disabled"],
      size: "sm",
      class: "px-2 py-1",
    },
    {
      kind: ["iconOnly"],
      size: "md",
      class: "p-4",
    },
    {
      kind: ["iconOnly"],
      size: "sm",
      class: "p-2",
    },
    {
      kind: ["transparent"],
      class: "px-2 py-1",
    },
  ],
  defaultVariants: {
    kind: "default",
    size: "md",
  },
});

export function Button({
  disabled,
  icon,
  iconPosition = "right",
  id,
  kind = "default",
  label,
  labelId,
  name,
  size = "md",
  type = "button",
  onClick,
  ...props
}: ButtonProps & ComponentPropsWithoutRef<"button">) {
  const uId = useId();
  const lId = useId();

  return (
    <BaseButton
      aria-labelledby={labelId ?? lId}
      className={button({ kind, size })}
      disabled={disabled}
      focusableWhenDisabled
      id={id ?? uId}
      onClick={onClick}
      type={type}
      {...props}
    >
      {iconPosition === "left" && icon}
      <span className={kind === "iconOnly" ? "sr-only" : ""} id={labelId}>
        {label}
      </span>
      {iconPosition === "right" && icon}
    </BaseButton>
  );
}
