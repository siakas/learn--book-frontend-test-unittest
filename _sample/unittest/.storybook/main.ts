import type { StorybookConfig } from "@storybook/react-vite";
import react from "@vitejs/plugin-react";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: ["@storybook/addon-links", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  // このサンプルには vite.config がないため、JSX の変換に React プラグインを追加する
  viteFinal: (config) => mergeConfig(config, { plugins: [react()] }),
};

export default config;
