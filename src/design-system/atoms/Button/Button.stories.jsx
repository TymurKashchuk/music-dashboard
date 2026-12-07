import Button from './Button.jsx';
import { HeartIcon } from '../../../assets/icons.jsx';

export default {
    title: 'Design System/Atoms/Button',
    component: Button,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Універсальна кнопка дизайн-системи. Підтримує кілька візуальних варіантів, розмірів, активний стан, режим іконки та поліморфний рендер через prop `as` (наприклад, для тегів `<a>` або `<Link>`).',
            },
        },
    },
    argTypes: {
        as: {
            control: false,
            description: 'HTML-тег або React-компонент, у вигляді якого рендериться кнопка (наприклад, `"a"` або `Link`).',
            table: { defaultValue: { summary: 'button' } },
        },
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'danger', 'ghost'],
            description: 'Візуальний стиль кнопки відповідно до її ролі в інтерфейсі.',
            table: { defaultValue: { summary: 'secondary' } },
        },
        size: {
            control: 'select',
            options: ['sm', 'md'],
            description: 'Розмір кнопки та її внутрішніх відступів.',
            table: { defaultValue: { summary: 'md' } },
        },
        active: {
            control: 'boolean',
            description: 'Позначає активний або обраний стан (наприклад, вибраний тип графіка чи доданий в обране трек).',
            table: { defaultValue: { summary: 'false' } },
        },
        iconOnly: {
            control: 'boolean',
            description: 'Вирівнює відступи для квадратної кнопки, яка містить лише іконку.',
            table: { defaultValue: { summary: 'false' } },
        },
        disabled: {
            control: 'boolean',
            description: 'Блокує взаємодію з кнопкою та знижує її прозорість.',
            table: { defaultValue: { summary: 'false' } },
        },
        type: {
            control: 'select',
            options: ['button', 'submit', 'reset'],
            description: 'Атрибут `type`, який передається лише тоді, коли `as="button"`.',
            table: { defaultValue: { summary: 'button' } },
        },
        children: {
            control: 'text',
            description: 'Текст або дочірні елементи всередині кнопки.',
        },
        onClick: {
            action: 'clicked',
            description: 'Обробник події натискання на кнопку.',
        },
    },
};

export const Primary = {
    args: {
        variant: 'primary',
        children: 'Завантажити MP3',
    },
    parameters: {
        docs: {
            description: {
                story: 'Основна акцентна дія на сторінці (використовує токен `--color-primary`).',
            },
        },
    },
};

export const Secondary = {
    args: {
        variant: 'secondary',
        children: 'Світла тема',
    },
    parameters: {
        docs: {
            description: {
                story: 'Вторинна дія або стандартний контрол інтерфейсу.',
            },
        },
    },
};

export const Danger = {
    args: {
        variant: 'danger',
        children: 'Скинути фільтри',
    },
    parameters: {
        docs: {
            description: {
                story: 'Використовується для деструктивних дій або скидання налаштувань.',
            },
        },
    },
};

export const Ghost = {
    args: {
        variant: 'ghost',
        children: 'Дія без фону',
    },
    parameters: {
        docs: {
            description: {
                story: 'Полегшений варіант із прозорим фоном для таблиць і другорядних дій.',
            },
        },
    },
};

export const Active = {
    args: {
        variant: 'secondary',
        active: true,
        children: 'Стовпчиковий',
    },
    parameters: {
        docs: {
            description: {
                story: 'Підсвічений активний стан, наприклад для перемикачів режимів.',
            },
        },
    },
};

export const Small = {
    args: {
        variant: 'secondary',
        size: 'sm',
        children: 'Компактна кнопка',
    },
    parameters: {
        docs: {
            description: {
                story: 'Зменшений розмір для щільних панелей (лічильник, перемикач графіка).',
            },
        },
    },
};

export const Disabled = {
    args: {
        variant: 'primary',
        disabled: true,
        children: 'Недоступно',
    },
    parameters: {
        docs: {
            description: {
                story: 'Заблокований стан кнопки без можливості кліку.',
            },
        },
    },
};

export const IconOnly = {
    args: {
        variant: 'ghost',
        size: 'sm',
        iconOnly: true,
        active: true,
        'aria-label': 'Додати в обране',
        children: <HeartIcon filled />,
    },
    parameters: {
        docs: {
            description: {
                story: 'Компактна кнопка з іконкою без тексту (наприклад, для перемикання обраного в таблиці).',
            },
        },
    },
};

export const AllVariants = {
    render: () => (
        <div style={{ display: 'flex', gap: 'var(--space-2-5)', flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="secondary" active>Active</Button>
            <Button variant="primary" disabled>Disabled</Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Зведене порівняння всіх варіантів та станів кнопки.',
            },
        },
    },
};
