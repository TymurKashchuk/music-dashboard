import { useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Badge, Button, Card, DataTable } from '../../design-system';
import { formatDuration } from '../../utils/formatters.js';
import { HeartIcon } from '../../assets/icons.jsx';
import {
    selectFavoriteIds,
    selectFavoritesCount,
    toggleFavorite,
} from '../../store/slices/favoritesSlice.js';

function TrackTable({
    tracks = [],
    sortKey,
    sortDirection,
    onSortChange,
    viewMode = 'comfortable',
}) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const favoriteIds = useSelector(selectFavoriteIds);
    const favoritesCount = useSelector(selectFavoritesCount);

    const columns = useMemo(() => [
        {
            key: 'favorite',
            header: 'Обране',
            render: (track) => {
                const isFavorite = favoriteIds.includes(String(track.id));
                return (
                    <Button
                        variant="ghost"
                        size="sm"
                        iconOnly
                        active={isFavorite}
                        onClick={(e) => {
                            e.stopPropagation();
                            dispatch(toggleFavorite(track.id));
                        }}
                        aria-label={isFavorite ? 'Видалити з обраного' : 'Додати в обране'}
                        title={isFavorite ? 'Видалити з обраного' : 'Додати в обране'}
                    >
                        <HeartIcon filled={isFavorite} />
                    </Button>
                );
            },
        },
        {
            key: 'title',
            header: 'Назва',
            sortable: true,
            render: (track) => (
                <Link
                    to={`/track/${track.id}`}
                    className="track-title-link"
                    onClick={(e) => e.stopPropagation()}
                >
                    {track.title}
                </Link>
            ),
        },
        {
            key: 'artist',
            header: 'Виконавець',
            sortable: true,
        },
        {
            key: 'album',
            header: 'Альбом',
        },
        {
            key: 'genre',
            header: 'Жанр',
            render: (track) => <Badge>{track.genre}</Badge>,
        },
        {
            key: 'duration',
            header: 'Тривалість',
            sortable: true,
            render: (track) => formatDuration(track.duration),
        },
    ], [favoriteIds, dispatch]);

    return (
        <Card>
            <div className="tracklist-header">
                <div>
                    <h3>Каталог треків Jamendo</h3>
                    <p className="widget-desc">
                        Клікніть на заголовок стовпця, щоб відсортувати список · В обраному: <strong>{favoritesCount}</strong>
                    </p>
                </div>
            </div>

            <DataTable
                columns={columns}
                data={tracks}
                sortKey={sortKey}
                sortDirection={sortDirection}
                onSortChange={onSortChange}
                onRowClick={(track) => navigate(`/track/${track.id}`)}
                density={viewMode}
            />
        </Card>
    );
}

export default TrackTable;
