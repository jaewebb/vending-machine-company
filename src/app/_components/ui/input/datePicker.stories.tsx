import { fn } from "storybook/test";
import preview from "~/../.storybook/preview";

import { DatePicker } from "./datePicker";

const meta = preview.meta({
  title: "DatePicker",
  component: DatePicker,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    disabled: { control: "boolean" },
    id: { control: "text" },
    label: { control: "text" },
    max: { control: "text" },
    min: { control: "text" },
    name: { control: "text" },
    required: { control: "boolean" },
    size: { control: "select", options: ["sm", "md"] },
    value: { control: "text" },
    onBlur: fn(),
    onChange: fn(),
    onFocus: fn(),
  },
  args: {
    id: "testDatePicker",
    name: "testDatePicker",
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
