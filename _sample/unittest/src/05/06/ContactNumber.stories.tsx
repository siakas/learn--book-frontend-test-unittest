import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContactNumber } from "./ContactNumber";

export default {
  component: ContactNumber,
} satisfies Meta<typeof ContactNumber>;

type Story = StoryObj<typeof ContactNumber>;

export const Default: Story = {};
