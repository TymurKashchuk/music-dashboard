import Select from './Select.jsx';

const SAMPLE_OPTIONS = [
    { value: 'all', label: 'Усі жанри' },
    { value: 'rock', label: 'Rock' },
    { value: 'pop', label: 'Pop' },
    { value: 'electronic', label: 'Electronic' },
];

export default {
    title: 'Design System/Atoms/Select',
    component: Select,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Випадаючий список вибору. Може приймати масив обʼєктів `options` (`{ value, label }`) або вкладені елементи `<option>` через `children`, підтримує `ref` для `react-hook-form`.',
            },
        },
    },
    argTypes: {
        options: {
            control: 'object',
            description: 'Масив варіантів вибору у форматі `[{ value, label }]`.',
        },
        size: {
            control: 'select',
            options: ['sm', 'md'],
            description: 'Розмір випадаючого списку.',
            table: { defaultValue: { summary: 'md' } },
        },
        error: {
            control: 'boolean',
            description: 'Відображає стан помилки валідації.',
            table: { defaultValue: { summary: 'false' } },
        },
        disabled: {
            control: 'boolean',
            description: 'Блокує зміну вибраного значення.',
            table: { defaultValue: { summary: 'false' } },
        },
        fullWidth: {
            control: 'boolean',
            description: 'Розтягує список на 100% ширини контейнера.',
            table: { defaultValue: { summary: 'true' } },
        },
    },
};

export const Default = {
    args: {
        options: SAMPLE_OPTIONS,
        defaultValue: 'all',
    },
    parameters: {
        docs: {
            description: {
                story: 'Стандартний селект зі списком жанрів.',
            },
        },
    },
};

export const Small = {
    args: {
        size: 'sm',
        options: SAMPLE_OPTIONS,
        defaultValue: 'electronic',
    },
    parameters: {
        docs: {
            description: {
                story: 'Компактний варіант списку.',
            },
        },
    },
};

export const WithError = {
    args: {
        options: SAMPLE_OPTIONS,
        error: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Стан помилки валідації для селекту.',
            },
        },
    },
};

export const Disabled = {
    args: {
        options: SAMPLE_OPTIONS,
        disabled: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Неактивний селект.',
            },
        },
    },
};
