import preview from "~/../.storybook/preview";

import { Tooltip } from "./tooltip";

const meta = preview.meta({
  title: "Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: {
    text: "This is a test tooltip",
    children: <div>Hover Me!</div>
  },
});
