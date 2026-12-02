import './Spinner.css';

function Spinner({
    size = 'md',
    label = 'Завантаження...',
    className = '',
    ...rest
}) {
    const classes = ['ds-spinner', `ds-spinner--${size}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <span
            className={classes}
            role="status"
            aria-label={label}
            {...rest}
        />
    );
}

export default Spinner;
