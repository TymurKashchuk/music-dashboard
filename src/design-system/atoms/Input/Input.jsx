import './Input.css';

function Input({
    size = 'md',
    error = false,
    fullWidth = true,
    className = '',
    ref,
    ...rest
}) {
    const classes = [
        'ds-input',
        `ds-input--${size}`,
        fullWidth && 'ds-input--full',
        error && 'ds-input--error',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return <input ref={ref} className={classes} aria-invalid={error || undefined} {...rest} />;
}

export default Input;
