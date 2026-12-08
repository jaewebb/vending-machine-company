import { Search } from "lucide-react";

import { fn } from "storybook/test";
import preview from "~/../.storybook/preview";
import { TextInput } from "./textInput";

const meta = preview.meta({
  title: "Text Input",
  component: TextInput,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text" },
    disabled: { control: "boolean" },
    icon: {
      control: { type: "select" },
      options: ["None", "Search"],
    },
    id: { control: "text" },
    label: { control: "text" },
    labelSrOnly: { control: "boolean" },
    minLength: { control: "number" },
    name: { control: "text" },
    placeholder: { control: "text" },
    required: { control: "boolean" },
    size: { control: "select", options: ["sm", "md"] },
    type: { control: "select", options: ["email", "password", "tel", "text", "url"] },
    value: { control: "text" },
    onBlur: fn(),
    onChange: fn(),
    onFocus: fn(),
  },
  args: {
    id: "testTextInput",
    name: "testTextInput",
  },
  render: (args) => {
    return (
      <TextInput
        {...args}
        icon={args.icon !== "None" ? <Search size={args.size === "md" ? 16 : 14} /> : undefined}
      />
    );
  },
});

export const Default = meta.story({
  args: {
    label: "Default",
  },
});

export const Icon = meta.story({
  args: {
    label: "Default",
    icon: <Search size={16} />,
    labelSrOnly: true,
  },
});

export const Disabled = meta.story({
  args: {
    label: "Disabled",
    disabled: true,
  },
});
