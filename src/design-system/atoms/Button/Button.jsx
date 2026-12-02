import './Button.css';

function Button({
    as: Component = 'button',
    children,
    variant = 'secondary',
    size = 'md',
    active = false,
    iconOnly = false,
    type = 'button',
    className = '',
    ...rest
}) {
    const classes = [
        'ds-button',
        `ds-button--${variant}`,
        `ds-button--${size}`,
        active && 'ds-button--active',
        iconOnly && 'ds-button--icon',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const componentProps = Component === 'button' ? { type } : {};

    return (
        <Component className={classes} {...componentProps} {...rest}>
            {children}
        </Component>
    );
}

export default Button;
