const config = {
    stories: ['../src/design-system/**/*.stories.@(js|jsx|mjs)'],
    addons: ['@storybook/addon-docs'],
    framework: {
        name: '@storybook/react-vite',
        options: {},
    },
};

export default config;
