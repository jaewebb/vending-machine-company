import preview from "~/../.storybook/preview";
import { ICONS } from "~/app/constants/icons";
import { TextArea } from "./textarea";

const meta = preview.meta({
  title: "Textarea",
  component: TextArea,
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
