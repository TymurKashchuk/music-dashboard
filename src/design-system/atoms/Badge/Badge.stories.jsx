import Badge from './Badge.jsx';

export default {
    title: 'Design System/Atoms/Badge',
    component: Badge,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Компактна мітка для відображення жанрів, категорій або коротких статусів у картках і таблицях.',
            },
        },
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['neutral', 'primary', 'danger'],
            description: 'Колірне оформлення мітки відповідно до її значення.',
            table: { defaultValue: { summary: 'neutral' } },
        },
        size: {
            control: 'select',
            options: ['sm', 'md'],
            description: 'Розмір шрифту та внутрішніх відступів мітки.',
            table: { defaultValue: { summary: 'sm' } },
        },
        children: {
            control: 'text',
            description: 'Текст або вміст мітки.',
        },
    },
};

export const Neutral = {
    args: {
        variant: 'neutral',
        children: 'Electronic',
    },
    parameters: {
        docs: {
            description: {
                story: 'Стандартний нейтральний тег (використовується для жанрів у таблиці та KPI-міток).',
            },
        },
    },
};

export const Primary = {
    args: {
        variant: 'primary',
        children: 'API',
    },
    parameters: {
        docs: {
            description: {
                story: 'Акцентний тег із мʼяким фоном основного кольору теми.',
            },
        },
    },
};

export const Danger = {
    args: {
        variant: 'danger',
        children: 'Помилка',
    },
    parameters: {
        docs: {
            description: {
                story: 'Тег для позначення помилок або критичних станів.',
            },
        },
    },
};

export const Medium = {
    args: {
        variant: 'neutral',
        size: 'md',
        children: 'Ambient',
    },
    parameters: {
        docs: {
            description: {
                story: 'Збільшений варіант мітки (наприклад, на сторінці деталей треку).',
            },
        },
    },
};

export const AllVariants = {
    render: () => (
        <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="primary" size="md">Medium</Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Усі варіанти та розміри мітки поруч для візуального порівняння.',
            },
        },
    },
};
