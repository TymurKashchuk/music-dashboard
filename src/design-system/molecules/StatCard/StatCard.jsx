import Card from '../../atoms/Card/Card.jsx';
import Badge from '../../atoms/Badge/Badge.jsx';
import './StatCard.css';

function StatCard({
    title,
    value,
    meta,
    icon,
    badge,
    children,
    className = '',
}) {
    const classes = ['ds-stat-card', className].filter(Boolean).join(' ');

    return (
        <Card padding="sm" className={classes}>
            <div className="ds-stat-card__header">
                {icon && <span className="ds-stat-card__icon">{icon}</span>}
                <span className="ds-stat-card__title">{title}</span>
                {badge && (typeof badge === 'string' ? <Badge>{badge}</Badge> : badge)}
                {children}
            </div>
            <strong className="ds-stat-card__value">{value}</strong>
            {meta && <span className="ds-stat-card__meta">{meta}</span>}
        </Card>
    );
}

export default StatCard;
