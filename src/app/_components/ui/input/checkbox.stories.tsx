import { fn } from "storybook/test";
import preview from "~/../.storybook/preview";

import { Checkbox } from "./checkbox";

const meta = preview.meta({
  title: "Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    id: { control: "text" },
    label: { control: "text" },
    name: { control: "text" },
    value: { control: "boolean" },
    onChange: fn(),
  },
  args: {
    id: "testCheckbox",
    name: "testCheckbox",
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
