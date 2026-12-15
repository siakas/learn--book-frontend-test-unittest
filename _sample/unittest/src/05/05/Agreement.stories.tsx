import type { Meta, StoryObj } from "@storybook/react-vite";
import { Agreement } from "./Agreement";

export default {
  component: Agreement,
} satisfies Meta<typeof Agreement>;

type Story = StoryObj<typeof Agreement>;

export const Default: Story = {};
