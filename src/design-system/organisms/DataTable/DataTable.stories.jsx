import { useState } from 'react';
import DataTable from './DataTable.jsx';
import Badge from '../../atoms/Badge/Badge.jsx';

const SAMPLE_DATA = [
    { id: '1', title: 'Dreams', artist: 'Loyalty Freak Music', genre: 'Electronic', duration: '3:34' },
    { id: '2', title: 'The Long Road', artist: 'Alex-Productions', genre: 'Cinematic', duration: '3:05' },
    { id: '3', title: 'Sunny Day', artist: 'LiQWYD', genre: 'Pop', duration: '2:52' },
];

const COLUMNS = [
    { key: 'title', header: 'Назва', sortable: true },
    { key: 'artist', header: 'Виконавець', sortable: true },
    {
        key: 'genre',
        header: 'Жанр',
        render: (row) => <Badge>{row.genre}</Badge>,
    },
    { key: 'duration', header: 'Тривалість', sortable: true },
];

export default {
    title: 'Design System/Organisms/DataTable',
    component: DataTable,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Організм універсальної таблиці даних. Не привʼязаний до конкретної моделі треків: колонки конфігуруються через масив `columns` (із підтримкою кастомного `render(row)`), сортування керується через `sortKey`/`sortDirection` і `onSortChange`.',
            },
        },
    },
    argTypes: {
        columns: {
            control: false,
            description: 'Конфігурація колонок: `{ key, header, sortable?, render?, width? }`.',
        },
        data: {
            control: 'object',
            description: 'Масив рядків для відображення в таблиці.',
        },
        rowKey: {
            control: 'text',
            description: 'Поле або функція `(row, index) => key` для унікального React-ключа рядка.',
            table: { defaultValue: { summary: 'id' } },
        },
        sortKey: {
            control: 'text',
            description: 'Ключ колонки, за якою зараз активне сортування.',
        },
        sortDirection: {
            control: 'select',
            options: ['asc', 'desc'],
            description: 'Поточний напрямок сортування.',
            table: { defaultValue: { summary: 'asc' } },
        },
        density: {
            control: 'select',
            options: ['comfortable', 'compact'],
            description: 'Щільність рядків таблиці (стандартна або компактна).',
            table: { defaultValue: { summary: 'comfortable' } },
        },
        emptyText: {
            control: 'text',
            description: 'Текст заглушки, коли масив `data` порожній.',
            table: { defaultValue: { summary: 'Немає даних для відображення' } },
        },
        onSortChange: {
            action: 'sortChanged',
            description: 'Колбек `(key, nextDirection) => void` при кліку на заголовок сортованої колонки.',
        },
        onRowClick: {
            action: 'rowClicked',
            description: 'Колбек `(row) => void` при натисканні на рядок таблиці.',
        },
    },
};

function InteractiveTable({ density = 'comfortable' }) {
    const [sortKey, setSortKey] = useState('title');
    const [sortDirection, setSortDirection] = useState('asc');

    const sorted = [...SAMPLE_DATA].sort((a, b) => {
        const dir = sortDirection === 'asc' ? 1 : -1;
        return String(a[sortKey]).localeCompare(String(b[sortKey])) * dir;
    });

    return (
        <DataTable
            columns={COLUMNS}
            data={sorted}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSortChange={(key, dir) => {
                setSortKey(key);
                setSortDirection(dir);
            }}
            density={density}
        />
    );
}

export const Comfortable = {
    render: () => <InteractiveTable density="comfortable" />,
    parameters: {
        docs: {
            description: {
                story: 'Стандартна таблиця з інтерактивним сортуванням по кліку на заголовки колонок.',
            },
        },
    },
};

export const Compact = {
    render: () => <InteractiveTable density="compact" />,
    parameters: {
        docs: {
            description: {
                story: 'Компактний режим таблиці зі зменшеними вертикальними відступами.',
            },
        },
    },
};

export const Empty = {
    args: {
        columns: COLUMNS,
        data: [],
        emptyText: 'За вашим запитом нічого не знайдено',
    },
    parameters: {
        docs: {
            description: {
                story: 'Відображення таблиці за відсутності записів.',
            },
        },
    },
};
