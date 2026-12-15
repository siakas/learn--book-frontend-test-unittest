import type { Meta, StoryObj } from "@storybook/react-vite";
import { DeliveryAddress } from "./DeliveryAddress";

export default {
  component: DeliveryAddress,
} satisfies Meta<typeof DeliveryAddress>;

type Story = StoryObj<typeof DeliveryAddress>;

export const Default: Story = {};
