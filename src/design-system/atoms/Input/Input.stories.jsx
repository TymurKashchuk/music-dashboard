import Input from './Input.jsx';

export default {
    title: 'Design System/Atoms/Input',
    component: Input,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Текстове поле вводу з підтримкою розмірів, стану помилки валідації (`aria-invalid`) та передачі `ref` для інтеграції з `react-hook-form`.',
            },
        },
    },
    argTypes: {
        size: {
            control: 'select',
            options: ['sm', 'md'],
            description: 'Розмір поля вводу.',
            table: { defaultValue: { summary: 'md' } },
        },
        error: {
            control: 'boolean',
            description: 'Перемикає поле у стан помилки (червона рамка та фокус-ринг).',
            table: { defaultValue: { summary: 'false' } },
        },
        disabled: {
            control: 'boolean',
            description: 'Вимикає редагування поля.',
            table: { defaultValue: { summary: 'false' } },
        },
        fullWidth: {
            control: 'boolean',
            description: 'Розтягує поле на всю ширину батьківського контейнера.',
            table: { defaultValue: { summary: 'true' } },
        },
        placeholder: {
            control: 'text',
            description: 'Текст-підказка у порожньому полі.',
        },
    },
};

export const Default = {
    args: {
        placeholder: 'Введіть назву треку...',
    },
    parameters: {
        docs: {
            description: {
                story: 'Стандартне текстове поле пошуку.',
            },
        },
    },
};

export const Small = {
    args: {
        size: 'sm',
        placeholder: 'Компактний інпут',
    },
    parameters: {
        docs: {
            description: {
                story: 'Компактна версія поля вводу для вузьких панелей.',
            },
        },
    },
};

export const WithError = {
    args: {
        defaultValue: '<script>',
        error: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Стан невалідного введення з червоним підсвічуванням рамки.',
            },
        },
    },
};

export const Disabled = {
    args: {
        placeholder: 'Поле заблоковано',
        disabled: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Заблоковане поле вводу, недоступне для редагування.',
            },
        },
    },
};
