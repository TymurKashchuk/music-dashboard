import '../src/design-system/tokens/tokens.css';
import '../src/design-system/themes/dark.css';
import '../src/design-system/themes/light.css';
import './preview.css';

const preview = {
    globalTypes: {
        theme: {
            description: 'Тема дизайн-системи',
            toolbar: {
                title: 'Theme',
                icon: 'circlehollow',
                items: [
                    { value: 'dark', title: 'Темна тема' },
                    { value: 'light', title: 'Світла тема' },
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: {
        theme: 'dark',
    },
    decorators: [
        (Story, context) => {
            const theme = context.globals.theme || 'dark';
            return (
                <div className="sb-theme-frame" data-theme={theme}>
                    <Story />
                </div>
            );
        },
    ],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;
