import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form } from "./Form";

export default {
  component: Form,
} satisfies Meta<typeof Form>;

type Story = StoryObj<typeof Form>;

export const Default: Story = {};
