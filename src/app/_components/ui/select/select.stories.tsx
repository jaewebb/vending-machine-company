import { fn } from "storybook/test";
import preview from "~/../.storybook/preview";

import { Select } from "./select";

const meta = preview.meta({
  title: "Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text" },
    disabled: { control: "boolean" },
    height: { control: "select", options: ["sm", "md"] },
    id: { control: "text" },
    label: { control: "text" },
    name: { control: "text" },
    options: { control: "text" },
    required: { control: "boolean" },
    selectOptionValue: { control: "select", options: ["", -1] },
    value: { control: "text" },
    onBlur: fn(),
    onChange: fn(),
    onFocus: fn(),
  },
  args: {
    id: "testSelect",
    name: "testSelect",
  },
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
