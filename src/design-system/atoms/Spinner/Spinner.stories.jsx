import Spinner from './Spinner.jsx';

export default {
    title: 'Design System/Atoms/Spinner',
    component: Spinner,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Індикатор асинхронного завантаження даних з підтримкою `role="status"` та `aria-label` для доступності.',
            },
        },
    },
    argTypes: {
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'Розмір індикатора завантаження (`16px`, `24px`, `32px`).',
            table: { defaultValue: { summary: 'md' } },
        },
        label: {
            control: 'text',
            description: 'Текстовий опис для скрінрідерів (`aria-label`).',
            table: { defaultValue: { summary: 'Завантаження...' } },
        },
    },
};

export const Small = {
    args: { size: 'sm' },
    parameters: {
        docs: {
            description: {
                story: 'Маленький індикатор для вбудовування поруч із текстом (наприклад, у панелі фільтрів).',
            },
        },
    },
};

export const Medium = {
    args: { size: 'md' },
    parameters: {
        docs: {
            description: {
                story: 'Стандартний розмір спінера для блоків очікування.',
            },
        },
    },
};

export const Large = {
    args: { size: 'lg' },
    parameters: {
        docs: {
            description: {
                story: 'Великий спінер для повноекранного або основного контейнера.',
            },
        },
    },
};

export const AllSizes = {
    render: () => (
        <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Порівняння всіх трьох розмірів індикатора.',
            },
        },
    },
};
