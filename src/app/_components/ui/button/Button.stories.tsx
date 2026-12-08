import { Save } from "lucide-react";

import preview from "~/../.storybook/preview";
import { ICONS } from "~/app/constants/icons";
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
      options: Object.keys(ICONS),
      mapping: ICONS,
    },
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
    disabled: true,
  },
});

export const Transparent = meta.story({
  args: {
    label: "Transparent",
    kind: "transparent",
  },
});

export const TransparentDisabled = meta.story({
  args: {
    label: "Transparent",
    kind: "transparent",
    disabled: true,
  },
});

export const Outline = meta.story({
  args: {
    label: "Outline",
    kind: "outline",
  },
});

export const OutlineDisabled = meta.story({
  args: {
    label: "Outline",
    kind: "outline",
    disabled: true,
  },
});

export const Icon = meta.story({
  args: {
    label: "Icon",
    kind: "iconOnly",
    icon: <Save size={16} />,
  },
});

export const IconDisabled = meta.story({
  args: {
    label: "Icon",
    kind: "iconOnly",
    icon: <Save size={16} />,
    disabled: true,
  },
});

export const Small = meta.story({
  args: {
    height: "sm",
    label: "Small",
  },
});

export const IconRight = meta.story({
  args: {
    label: "Icon on Right",
    icon: <Save size={16} />,
  },
});

export const IconLeft = meta.story({
  args: {
    label: "Icon on Left",
    icon: <Save size={16} />,
    iconPosition: "left",
  },
});
