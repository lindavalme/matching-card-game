/** @type {import('@storybook/react-vite').StorybookConfig} */
export default {
  stories: [
    '../src/**/*.stories.@(js|jsx)',
    '../src/**/*.mdx',
  ],

  addons: [
    '@storybook/addon-themes',
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
}
