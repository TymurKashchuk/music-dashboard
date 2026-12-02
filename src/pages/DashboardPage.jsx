import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { StatCard, StatusMessage } from '../design-system';
import Counter from '../components/widgets/Counter.jsx';
import ViewToggle from '../components/widgets/ViewToggle.jsx';
import GenreChart from '../components/charts/GenreChart.jsx';
import TrackTable from '../components/tracks/TrackTable.jsx';
import TrackFilter from '../components/filters/TrackFilter.jsx';
import { TracksIcon, ArtistIcon, DurationIcon } from '../assets/icons.jsx';

import { useTracks } from '../hooks/useTracks.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { selectFilters } from '../store/slices/filtersSlice.js';
import { selectViewMode } from '../store/slices/uiSlice.js';
import { sortTracks } from '../utils/sorting.js';
import { calculateTrackStats } from '../utils/formatters.js';

function DashboardPage() {
    const filters = useSelector(selectFilters);
    const viewMode = useSelector(selectViewMode);

    const debouncedSearch = useDebounce(filters.search, 400);

    const { tracks, error, isLoading, isError, isEmpty, isSuccess } = useTracks({
        search: debouncedSearch,
        genre: filters.genre,
        limit: filters.limit,
        order: filters.order,
    });

    const [sortKey, setSortKey] = useState('title');
    const [sortDirection, setSortDirection] = useState('asc');

    const sortedTracks = useMemo(
        () => sortTracks(tracks, sortKey, sortDirection),
        [tracks, sortKey, sortDirection]
    );

    const stats = useMemo(() => calculateTrackStats(tracks), [tracks]);

    return (
        <div className="dashboard-content">
            <section className="section-kpis" aria-label="KPI показники">
                <StatCard
                    title="Усього треків"
                    value={isLoading ? '...' : stats.totalTracks}
                    meta="Реальні дані Jamendo"
                    icon={<TracksIcon />}
                    badge="API"
                />

                <StatCard
                    title="Топ-виконавець"
                    value={isLoading ? '...' : stats.topArtist}
                    meta={isLoading ? '' : `${stats.topArtistCount} треки у вибірці`}
                    icon={<ArtistIcon />}
                    badge="Лідер"
                />

                <StatCard
                    title="Середня тривалість"
                    value={isLoading ? '...' : stats.avgDurationFormatted}
                    meta="Середній хронометраж"
                    icon={<DurationIcon />}
                    badge="Час"
                />
            </section>

            <section className="section-filters" aria-label="Панель фільтрів">
                <TrackFilter isLoading={isLoading} />
            </section>

            <section className="section-widgets" aria-label="Інтерактивні віджети">
                <Counter initialValue={0} title="Лічильник прослуховувань" />
                <ViewToggle />
            </section>

            <section className="section-main" aria-label="Каталог треків">
                {isLoading && (
                    <StatusMessage
                        status="loading"
                        title="Завантаження треків з Jamendo API..."
                    />
                )}

                {isError && (
                    <StatusMessage
                        status="error"
                        title={`Помилка завантаження: ${error}`}
                        description="Перевірте VITE_JAMENDO_CLIENT_ID у файлі .env та підключення до Інтернету."
                    />
                )}

                {isEmpty && !isLoading && (
                    <StatusMessage
                        status="empty"
                        title="Треків за вашим запитом не знайдено."
                        description="Спробуйте змінити фільтри або скинути їх."
                    />
                )}

                {isSuccess && (
                    <TrackTable
                        tracks={sortedTracks}
                        sortKey={sortKey}
                        sortDirection={sortDirection}
                        onSortChange={(key, direction) => {
                            setSortKey(key);
                            setSortDirection(direction);
                        }}
                        viewMode={viewMode}
                    />
                )}
            </section>

            {isSuccess && tracks.length > 0 && (
                <section className="section-chart" aria-label="Розподіл за жанрами">
                    <GenreChart tracks={tracks} />
                </section>
            )}
        </div>
    );
}

export default DashboardPage;
