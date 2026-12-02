import StatusMessage from './StatusMessage.jsx';
import Button from '../../atoms/Button/Button.jsx';

export default {
    title: 'Design System/Molecules/StatusMessage',
    component: StatusMessage,
    tags: ['autodocs'],
    argTypes: {
        status: {
            control: 'select',
            options: ['loading', 'error', 'empty'],
        },
    },
};

export const Loading = {
    args: {
        status: 'loading',
        title: 'Завантаження треків з Jamendo API...',
    },
};

export const ErrorState = {
    args: {
        status: 'error',
        title: 'Помилка завантаження: Network Error',
        description: 'Перевірте VITE_JAMENDO_CLIENT_ID у файлі .env та підключення до Інтернету.',
    },
};

export const Empty = {
    args: {
        status: 'empty',
        title: 'Треків за вашим запитом не знайдено.',
        description: 'Спробуйте змінити фільтри або скинути їх.',
    },
};

export const WithAction = {
    args: {
        status: 'error',
        title: '404 — Сторінку не знайдено',
        description: 'Такої адреси не існує або запитаний ресурс було переміщено.',
        action: <Button variant="secondary">Повернутися на головну</Button>,
    },
};
