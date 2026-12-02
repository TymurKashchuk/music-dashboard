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
    argTypes: {
        density: {
            control: 'select',
            options: ['comfortable', 'compact'],
        },
        onRowClick: { action: 'rowClicked' },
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
};

export const Compact = {
    render: () => <InteractiveTable density="compact" />,
};

export const Empty = {
    args: {
        columns: COLUMNS,
        data: [],
        emptyText: 'За вашим запитом нічого не знайдено',
    },
};
