import preview from "~/../.storybook/preview";

import { Checkbox } from "./checkbox";

const meta = preview.meta({
  title: "Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: {
    checked: true,
    label: "Default",
  },
});

export const Disabled = meta.story({
  args: {
    label: "Disabled",
    disabled: true,
  },
});
