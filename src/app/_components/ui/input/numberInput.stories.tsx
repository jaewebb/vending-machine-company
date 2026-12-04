import { fn } from "storybook/test";
import preview from "~/../.storybook/preview";

import { NumberInput } from "./numberInput";

const meta = preview.meta({
  title: "Number Input",
  component: NumberInput,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    disabled: { control: "boolean" },
    id: { control: "text" },
    label: { control: "text" },
    max: { control: "number" },
    min: { control: "number" },
    name: { control: "text" },
    placeholder: { control: "text" },
    required: { control: "boolean" },
    size: { control: "select", options: ["sm", "md"] },
    value: { control: "number" },
    onBlur: fn(),
    onChange: fn(),
    onFocus: fn(),
  },
  args: {
    id: "testNumberInput",
    name: "testNumberInput",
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
