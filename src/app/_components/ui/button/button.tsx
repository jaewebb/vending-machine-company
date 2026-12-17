"use client";

import { Button as BaseButton } from "@base-ui/react/button";

import type { ReactNode } from "react";
import { tv } from "tailwind-variants";

import Link from "next/link";

export interface ButtonProps {
  height?: "sm" | "md";
  href?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  kind?: "default" | "iconOnly" | "outline" | "transparent";
  label: string;
}

const button = tv({
  base: `
    flex justify-center items-center gap-2 rounded-sm transition
    data-disabled:cursor-not-allowed
  `,
  variants: {
    kind: {
      default: `
        bg-button hover:bg-button-hover text-button-foreground
        data-disabled:text-button-disabled-foreground data-disabled:bg-button-disabled
      `,
      iconOnly: "",
      outline: `
      text-button bg-transparent
        border border-button
        hover:border-button-hover hover:text-button-hover
        data-disabled:text-button-disabled
      `,
      transparent: " not-data-disabled:hover:bg-button-transparent-hover",
    },
    height: {
      sm: "text-sm",
      md: "",
    },
  },
  compoundVariants: [
    {
      kind: ["default", "outline"],
      height: "md",
      class: "lg:px-4 px-2 lg:py-2 py-1",
    },
    {
      kind: ["default", "outline"],
      height: "sm",
      class: "px-2 py-1",
    },
    {
      kind: ["iconOnly"],
      height: "md",
      class: "p-4",
    },
    {
      kind: ["iconOnly"],
      height: "sm",
      class: "p-2",
    },
    {
      kind: ["transparent"],
      class: "px-2 py-1",
    },
    {
      kind: ["iconOnly", "transparent"],
      class:
        "text-button not-data-disabled:hover:text-button-hover data-disabled:text-button-hover",
    },
  ],
  defaultVariants: {
    kind: "default",
    height: "md",
  },
});

export function Button({
  href,
  icon,
  iconPosition = "right",
  kind = "default",
  label,
  height = "md",
  ...props
}: ButtonProps & BaseButton.Props) {
  return href ? (
    <Link className={button({ height, kind })} href={href}>
      {iconPosition === "left" && icon}
      <span className={kind === "iconOnly" ? "sr-only" : ""}>{label}</span>
      {iconPosition === "right" && icon}
    </Link>
  ) : (
    <BaseButton className={button({ height, kind })} {...props}>
      {iconPosition === "left" && icon}
      <span className={kind === "iconOnly" ? "sr-only" : ""}>{label}</span>
      {iconPosition === "right" && icon}
    </BaseButton>
  );
}
