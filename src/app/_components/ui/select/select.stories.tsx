import preview from "~/../.storybook/preview";

import { Select } from "./select";

const meta = preview.meta({
  title: "Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: {
    label: "Default",
    options: [{ label: "label", value: "value" }],
  },
});

export const Disabled = meta.story({
  args: {
    label: "Disabled",
    options: [{ label: "label", value: "value" }],
    disabled: true,
  },
});
