import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card } from '../../design-system';
import { selectChartType, setChartType } from '../../store/slices/uiSlice.js';
import { selectIsDark } from '../../store/slices/themeSlice.js';
import GenreChartRenderer from './GenreChartRenderer.jsx';

const CHART_TYPES = [
    { value: 'bar', label: 'Стовпчиковий' },
    { value: 'line', label: 'Лінійний' },
];

function GenreChart({ tracks = [] }) {
    const dispatch = useDispatch();
    const chartType = useSelector(selectChartType);
    const isDark = useSelector(selectIsDark);

    const chartData = useMemo(() => {
        const counts = tracks.reduce((acc, track) => {
            const genre = track.genre || 'Other';
            acc[genre] = (acc[genre] || 0) + 1;
            return acc;
        }, {});

        return Object.entries(counts)
            .map(([genre, count]) => ({ genre, count }))
            .sort((a, b) => b.count - a.count);
    }, [tracks]);

    return (
        <Card>
            <div className="chart-header">
                <div>
                    <h3>Розподіл за жанрами</h3>
                    <p className="widget-desc">
                        Кількість треків у поточній вибірці (реагує на активні фільтри)
                    </p>
                </div>

                <div className="chart-switcher" role="group" aria-label="Тип графіка">
                    {CHART_TYPES.map((item) => (
                        <Button
                            key={item.value}
                            size="sm"
                            variant="secondary"
                            active={chartType === item.value}
                            onClick={() => dispatch(setChartType(item.value))}
                        >
                            {item.label}
                        </Button>
                    ))}
                </div>
            </div>

            <GenreChartRenderer data={chartData} type={chartType} isDark={isDark} />
        </Card>
    );
}

export default GenreChart;
