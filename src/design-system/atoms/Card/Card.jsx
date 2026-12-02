import './Card.css';

function Card({
    as: Component = 'div',
    children,
    variant = 'default',
    padding = 'md',
    className = '',
    ...rest
}) {
    const classes = [
        'ds-card',
        `ds-card--${variant}`,
        `ds-card--padding-${padding}`,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Component className={classes} {...rest}>
            {children}
        </Component>
    );
}

export default Card;
