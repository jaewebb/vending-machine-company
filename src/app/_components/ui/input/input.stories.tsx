import { Search } from "lucide-react";

import preview from "~/../.storybook/preview";
import { ICONS } from "~/app/constants/icons";
import { Input } from "./input";

const meta = preview.meta({
  title: "Input",
  component: Input,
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
    required: { control: "boolean" },
    value: { control: "text" },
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

export const Icon = meta.story({
  args: {
    height: "sm",
    icon: <Search size={18} />,
  },
});
