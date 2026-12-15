import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form } from "./Form";

export default {
  component: Form,
  args: { name: "taro" },
} satisfies Meta<typeof Form>;

type Story = StoryObj<typeof Form>;

export const Default: Story = {};
