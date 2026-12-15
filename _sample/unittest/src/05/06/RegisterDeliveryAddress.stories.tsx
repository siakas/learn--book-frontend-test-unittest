import type { Meta, StoryObj } from "@storybook/react-vite";
import { RegisterDeliveryAddress } from "./RegisterDeliveryAddress";

export default {
  component: RegisterDeliveryAddress,
} satisfies Meta<typeof RegisterDeliveryAddress>;

type Story = StoryObj<typeof RegisterDeliveryAddress>;

export const Default: Story = {};
