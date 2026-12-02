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
    argTypes: {
        size: {
            control: 'select',
            options: ['sm', 'md'],
        },
        error: { control: 'boolean' },
        disabled: { control: 'boolean' },
        fullWidth: { control: 'boolean' },
    },
};

export const Default = {
    args: {
        options: SAMPLE_OPTIONS,
        defaultValue: 'all',
    },
};

export const Small = {
    args: {
        size: 'sm',
        options: SAMPLE_OPTIONS,
        defaultValue: 'electronic',
    },
};

export const WithError = {
    args: {
        options: SAMPLE_OPTIONS,
        error: true,
    },
};

export const Disabled = {
    args: {
        options: SAMPLE_OPTIONS,
        disabled: true,
    },
};
