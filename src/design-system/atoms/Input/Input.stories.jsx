import Input from './Input.jsx';

export default {
    title: 'Design System/Atoms/Input',
    component: Input,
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
        placeholder: 'Введіть назву треку...',
    },
};

export const Small = {
    args: {
        size: 'sm',
        placeholder: 'Компактний інпут',
    },
};

export const WithError = {
    args: {
        defaultValue: '<script>',
        error: true,
    },
};

export const Disabled = {
    args: {
        placeholder: 'Поле заблоковано',
        disabled: true,
    },
};
