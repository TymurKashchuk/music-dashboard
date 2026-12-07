import StatusMessage from './StatusMessage.jsx';
import Button from '../../atoms/Button/Button.jsx';

export default {
    title: 'Design System/Molecules/StatusMessage',
    component: StatusMessage,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Універсальний блок відображення станів інтерфейсу: завантаження (`loading`), помилки (`error`) або порожнього результату (`empty`). Побудований на базі `Card` та `Spinner`.',
            },
        },
    },
    argTypes: {
        status: {
            control: 'select',
            options: ['loading', 'error', 'empty'],
            description: 'Тип стану, що визначає оформлення картки та наявність спінера.',
            table: { defaultValue: { summary: 'empty' } },
        },
        title: {
            control: 'text',
            description: 'Основне повідомлення стану.',
        },
        description: {
            control: 'text',
            description: 'Додаткова підказка або пояснення для користувача.',
        },
        action: {
            control: false,
            description: 'Слот для кнопки або посилання дії (наприклад, повернення на головну).',
        },
    },
};

export const Loading = {
    args: {
        status: 'loading',
        title: 'Завантаження треків з Jamendo API...',
    },
    parameters: {
        docs: {
            description: {
                story: 'Стан очікування відповіді від сервера з автоматично доданим `Spinner`.',
            },
        },
    },
};

export const ErrorState = {
    args: {
        status: 'error',
        title: 'Помилка завантаження: Network Error',
        description: 'Перевірте VITE_JAMENDO_CLIENT_ID у файлі .env та підключення до Інтернету.',
    },
    parameters: {
        docs: {
            description: {
                story: 'Стан помилки з червоною карткою (`Card variant="danger"`).',
            },
        },
    },
};

export const Empty = {
    args: {
        status: 'empty',
        title: 'Треків за вашим запитом не знайдено.',
        description: 'Спробуйте змінити фільтри або скинути їх.',
    },
    parameters: {
        docs: {
            description: {
                story: 'Інформаційний стан, коли пошук не дав результатів.',
            },
        },
    },
};

export const WithAction = {
    args: {
        status: 'error',
        title: '404 — Сторінку не знайдено',
        description: 'Такої адреси не існує або запитаний ресурс було переміщено.',
        action: <Button variant="secondary">Повернутися на головну</Button>,
    },
    parameters: {
        docs: {
            description: {
                story: 'Варіант повідомлення з кнопкою дії (використовується на сторінці 404).',
            },
        },
    },
};
