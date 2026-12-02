import Card from '../../atoms/Card/Card.jsx';
import Spinner from '../../atoms/Spinner/Spinner.jsx';
import './StatusMessage.css';

function StatusMessage({
    status = 'empty',
    title,
    description,
    action,
    className = '',
}) {
    const isError = status === 'error';
    const isLoading = status === 'loading';

    const classes = ['ds-status', isError && 'ds-status--error', className]
        .filter(Boolean)
        .join(' ');

    return (
        <Card variant={isError ? 'danger' : 'default'} padding="lg" className={classes}>
            {isLoading && <Spinner size="md" />}
            {title && <p className="ds-status__title">{title}</p>}
            {description && <p className="ds-status__description">{description}</p>}
            {action && <div className="ds-status__action">{action}</div>}
        </Card>
    );
}

export default StatusMessage;
