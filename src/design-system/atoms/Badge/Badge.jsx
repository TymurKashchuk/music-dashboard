import './Badge.css';

function Badge({
    children,
    variant = 'neutral',
    size = 'sm',
    className = '',
    ...rest
}) {
    const classes = [
        'ds-badge',
        `ds-badge--${variant}`,
        `ds-badge--${size}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={classes} {...rest}>
            {children}
        </span>
    );
}

export default Badge;
