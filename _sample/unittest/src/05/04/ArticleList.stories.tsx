import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArticleList } from "./ArticleList";
import { items } from "./fixture";

export default {
  component: ArticleList,
} satisfies Meta<typeof ArticleList>;

type Story = StoryObj<typeof ArticleList>;

export const Default: Story = {
  args: { items },
};

export const NoItem: Story = {
  args: { items: [] },
};
