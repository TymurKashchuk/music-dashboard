import Card from './Card.jsx';

export default {
    title: 'Design System/Atoms/Card',
    component: Card,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Базовий контейнер поверхні для групування елементів інтерфейсу. Підтримує семантичні варіанти фону/рамки, фіксовані відступи через токени та зміну кореневого тегу через `as`.',
            },
        },
    },
    argTypes: {
        as: {
            control: false,
            description: 'HTML-тег або компонент, яким рендериться картка (`div`, `section`, `article`).',
            table: { defaultValue: { summary: 'div' } },
        },
        variant: {
            control: 'select',
            options: ['default', 'subtle', 'danger'],
            description: 'Стиль поверхні: основна картка, вкладений блок або блок помилки.',
            table: { defaultValue: { summary: 'default' } },
        },
        padding: {
            control: 'select',
            options: ['none', 'sm', 'md', 'lg'],
            description: 'Розмір внутрішніх відступів на основі токенів `--space-*`.',
            table: { defaultValue: { summary: 'md' } },
        },
        children: {
            control: 'text',
            description: 'Вміст усередині картки.',
        },
    },
};

export const Default = {
    args: {
        variant: 'default',
        padding: 'md',
        children: 'Базова картка інтерфейсу',
    },
    parameters: {
        docs: {
            description: {
                story: 'Стандартна картка для секцій дашборду та віджетів.',
            },
        },
    },
};

export const Subtle = {
    args: {
        variant: 'subtle',
        padding: 'sm',
        children: 'Вкладений контейнер (наприклад, для аудіоплеєра)',
    },
    parameters: {
        docs: {
            description: {
                story: 'Приглушений фон для вкладених секцій усередині іншої картки.',
            },
        },
    },
};

export const Danger = {
    args: {
        variant: 'danger',
        padding: 'md',
        children: 'Картка стану помилки',
    },
    parameters: {
        docs: {
            description: {
                story: 'Варіант оформлення для повідомлень про помилки.',
            },
        },
    },
};
