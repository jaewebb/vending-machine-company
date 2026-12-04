"use client";

import { type ComponentPropsWithoutRef, type ReactNode, useId } from "react";
import { tv } from "tailwind-variants";

interface ButtonProps {
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  kind?: "default" | "iconOnly" | "transparent" | "disabled";
  label: string;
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
  icon,
  iconPosition = "right",
  id,
  kind = "default",
  label,
  name,
  size = "md",
  type = "button",
  onClick,
  ...props
}: ButtonProps & ComponentPropsWithoutRef<"button">) {
  const uid = useId();

  return (
    <button
      aria-disabled={kind === "disabled"}
      aria-label={kind === "iconOnly" ? label : undefined}
      className={button({ kind, size })}
      id={id ?? uid}
      name={name}
      onClick={kind === "disabled" ? () => {} : onClick}
      type={type}
      {...props}
    >
      {iconPosition === "left" && icon}
      {kind !== "iconOnly" && label}
      {iconPosition === "right" && icon}
    </button>
  );
}
