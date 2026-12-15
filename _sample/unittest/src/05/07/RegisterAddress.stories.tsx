import type { Meta, StoryObj } from "@storybook/react-vite";
import { RegisterAddress } from "./RegisterAddress";

export default {
  component: RegisterAddress,
} satisfies Meta<typeof RegisterAddress>;

type Story = StoryObj<typeof RegisterAddress>;

export const Default: Story = {};
