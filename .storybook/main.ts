import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs', '@storybook/addon-onboarding'],
  framework: '@storybook/angular',
  // The Angular browser target already adds its own SourceMapDevToolPlugin.
  // Since @angular-devkit/build-angular 21.2.28 (bundling webpack 5.112),
  // Storybook's default `devtool` also emits .map assets with the same names,
  // failing with "Multiple assets emit different content to the same filename".
  // Let Angular's plugin own source maps.
  webpackFinal: async (webpackConfig) => ({ ...webpackConfig, devtool: false }),
};
export default config;
