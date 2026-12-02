import './DataTable.css';

function SortIndicator({ active, direction }) {
    if (!active) {
        return (
            <svg
                className="ds-table__sort-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M7 15l5 5 5-5" />
                <path d="M7 9l5-5 5 5" />
            </svg>
        );
    }

    return (
        <svg
            className="ds-table__sort-icon ds-table__sort-icon--active"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {direction === 'asc'
                ? <path d="M18 15l-6-6-6 6" />
                : <path d="M6 9l6 6 6-6" />}
        </svg>
    );
}

function DataTable({
    columns = [],
    data = [],
    rowKey = 'id',
    sortKey,
    sortDirection = 'asc',
    onSortChange,
    onRowClick,
    density = 'comfortable',
    emptyText = 'Немає даних для відображення',
    className = '',
}) {
    const getRowKey = (row, index) => {
        if (typeof rowKey === 'function') return rowKey(row, index);
        return row?.[rowKey] ?? index;
    };

    const handleSort = (key) => {
        if (!onSortChange) return;
        const nextDirection = sortKey === key && sortDirection === 'asc' ? 'desc' : 'asc';
        onSortChange(key, nextDirection);
    };

    const wrapperClasses = [
        'ds-table-wrapper',
        density === 'compact' && 'ds-table--compact',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={wrapperClasses}>
            <table className="ds-table">
                <thead>
                    <tr>
                        {columns.map((col) => {
                            const isSorted = sortKey === col.key;
                            const ariaSort = col.sortable && isSorted
                                ? (sortDirection === 'asc' ? 'ascending' : 'descending')
                                : undefined;

                            return (
                                <th
                                    key={col.key}
                                    className="ds-table__th"
                                    aria-sort={ariaSort}
                                    style={col.width ? { width: col.width } : undefined}
                                >
                                    {col.sortable && onSortChange ? (
                                        <button
                                            type="button"
                                            className="ds-table__sort-btn"
                                            onClick={() => handleSort(col.key)}
                                        >
                                            <span>{col.header}</span>
                                            <SortIndicator active={isSorted} direction={sortDirection} />
                                        </button>
                                    ) : (
                                        col.header
                                    )}
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length || 1} className="ds-table__empty">
                                {emptyText}
                            </td>
                        </tr>
                    ) : (
                        data.map((row, index) => (
                            <tr
                                key={getRowKey(row, index)}
                                className={`ds-table__row ${onRowClick ? 'ds-table__row--clickable' : ''}`}
                                onClick={onRowClick ? () => onRowClick(row) : undefined}
                            >
                                {columns.map((col) => (
                                    <td key={col.key} className="ds-table__td">
                                        {col.render ? col.render(row) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;
