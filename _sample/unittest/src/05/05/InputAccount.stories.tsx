import type { Meta, StoryObj } from "@storybook/react-vite";
import { InputAccount } from "./InputAccount";

export default {
  component: InputAccount,
} satisfies Meta<typeof InputAccount>;

type Story = StoryObj<typeof InputAccount>;

export const Default: Story = {};
