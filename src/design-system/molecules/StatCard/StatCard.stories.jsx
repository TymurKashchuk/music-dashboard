import StatCard from './StatCard.jsx';
import { TracksIcon, ArtistIcon } from '../../../assets/icons.jsx';

export default {
    title: 'Design System/Molecules/StatCard',
    component: StatCard,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Картка ключового показника (KPI), зібрана з атомів `Card` та `Badge`. Приймає довільну метрику, підпис, іконку й категорійний тег.',
            },
        },
    },
    argTypes: {
        title: {
            control: 'text',
            description: 'Назва показника у верхньому рядку картки.',
        },
        value: {
            control: 'text',
            description: 'Основне значення метрики (число або рядок).',
        },
        meta: {
            control: 'text',
            description: 'Додатковий пояснювальний підпис під основним значенням.',
        },
        badge: {
            control: 'text',
            description: 'Текст бейджа праворуч від заголовка або кастомний JSX-елемент.',
        },
        icon: {
            control: false,
            description: 'Іконка, яка відображається зліва від назви показника.',
        },
    },
};

export const Default = {
    args: {
        title: 'Усього треків',
        value: 20,
        meta: 'Реальні дані Jamendo',
        badge: 'API',
        icon: <TracksIcon />,
    },
    parameters: {
        docs: {
            description: {
                story: 'Картка із числовим показником та тегом джерела даних.',
            },
        },
    },
};

export const TopArtist = {
    args: {
        title: 'Топ-виконавець',
        value: 'Loyalty Freak Music',
        meta: '3 треки у вибірці',
        badge: 'Лідер',
        icon: <ArtistIcon />,
    },
    parameters: {
        docs: {
            description: {
                story: 'Картка з текстовим значенням лідера вибірки.',
            },
        },
    },
};

export const LoadingState = {
    args: {
        title: 'Усього треків',
        value: '...',
        meta: 'Очікування відповіді',
        badge: 'API',
        icon: <TracksIcon />,
    },
    parameters: {
        docs: {
            description: {
                story: 'Проміжний вигляд картки під час завантаження даних.',
            },
        },
    },
};
