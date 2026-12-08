import { Save } from "lucide-react";

import { fn } from "storybook/test";
import preview from "~/../.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
  title: "Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: { type: "select" },
      options: ["None", "Save"],
    },
    iconPosition: { control: "select", options: ["left", "right"] },
    id: { control: "text" },
    kind: { control: "select", options: ["default", "disabled", "iconOnly", "transparent"] },
    label: { control: "text" },
    name: { control: "text" },
    size: { control: "select", options: ["sm", "md"] },
    type: { control: "select", options: ["button", "submit", "reset"] },
  },
  args: {
    icon: "None",
    iconPosition: "right",
    id: "testButton",
    kind: "default",
    name: "testButton",
    size: "md",
    type: "button",
    onClick: fn(),
  },
  render: (args) => {
    return (
      <Button
        {...args}
        icon={args.icon !== "None" ? <Save size={args.size === "md" ? 16 : 14} /> : undefined}
      />
    );
  },
});

export const Default = meta.story({
  args: {
    label: "Default",
  },
});

export const Disabled = meta.story({
  args: {
    label: "Disabled",
    kind: "disabled",
  },
});

export const Transparent = meta.story({
  args: {
    label: "Transparent",
    kind: "transparent",
  },
});

export const Icon = meta.story({
  args: {
    label: "Icon",
    kind: "iconOnly",
    icon: "Save",
  },
});

export const Small = meta.story({
  args: {
    size: "sm",
    label: "Small",
  },
});

export const IconRight = meta.story({
  args: {
    label: "Icon on Right",
    icon: "Save",
  },
});

export const IconLeft = meta.story({
  args: {
    label: "Icon on Left",
    icon: "Save",
    iconPosition: "left",
  },
});
