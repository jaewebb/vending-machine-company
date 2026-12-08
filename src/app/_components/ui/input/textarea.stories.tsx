import { fn } from "storybook/test";
import preview from "~/../.storybook/preview";

import { TextArea } from "./textarea";

const meta = preview.meta({
  title: "Textarea",
  component: TextArea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text" },
    disabled: { control: "boolean" },
    id: { control: "text" },
    label: { control: "text" },
    name: { control: "text" },
    placeholder: { control: "text" },
    required: { control: "boolean" },
    size: { control: "select", options: ["sm", "md"] },
    value: { control: "text" },
    onBlur: fn(),
    onChange: fn(),
    onFocus: fn(),
  },
  args: {
    id: "testTextArea",
    name: "testTextArea",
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
