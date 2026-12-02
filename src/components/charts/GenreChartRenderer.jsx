import { useEffect, useRef, useState } from 'react';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';

function readChartTokens(element) {
    if (!element || typeof getComputedStyle !== 'function') {
        return {};
    }

    const styles = getComputedStyle(element);
    const read = (name) => styles.getPropertyValue(name).trim();

    return {
        accentColor: read('--color-primary'),
        gridColor: read('--color-border'),
        textColor: read('--color-text-muted'),
        surfaceColor: read('--color-surface'),
        textPrimary: read('--color-text'),
        radiusMd: read('--radius-md'),
    };
}

function GenreChartRenderer({ data = [], type = 'bar', isDark = true }) {
    const containerRef = useRef(null);
    const [tokens, setTokens] = useState({});

    useEffect(() => {
        setTokens(readChartTokens(containerRef.current));
    }, [isDark]);

    const tooltipStyle = {
        backgroundColor: tokens.surfaceColor,
        border: `1px solid ${tokens.gridColor}`,
        borderRadius: tokens.radiusMd,
        color: tokens.textPrimary,
    };

    return (
        <div className="chart-container" ref={containerRef}>
            <ResponsiveContainer width="100%" height={300}>
                {type === 'line' ? (
                    <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={tokens.gridColor} />
                        <XAxis dataKey="genre" stroke={tokens.textColor} fontSize={12} />
                        <YAxis allowDecimals={false} stroke={tokens.textColor} fontSize={12} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Line
                            type="monotone"
                            dataKey="count"
                            name="Треків"
                            stroke={tokens.accentColor}
                            strokeWidth={3}
                            dot={{ r: 5, fill: tokens.accentColor }}
                            activeDot={{ r: 7 }}
                        />
                    </LineChart>
                ) : (
                    <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={tokens.gridColor} />
                        <XAxis dataKey="genre" stroke={tokens.textColor} fontSize={12} />
                        <YAxis allowDecimals={false} stroke={tokens.textColor} fontSize={12} />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Bar
                            dataKey="count"
                            name="Треків"
                            fill={tokens.accentColor}
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                )}
            </ResponsiveContainer>
        </div>
    );
}

export default GenreChartRenderer;
