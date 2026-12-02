import './Select.css';

function Select({
    options,
    children,
    size = 'md',
    error = false,
    fullWidth = true,
    className = '',
    ref,
    ...rest
}) {
    const classes = [
        'ds-select',
        `ds-select--${size}`,
        fullWidth && 'ds-select--full',
        error && 'ds-select--error',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <select ref={ref} className={classes} aria-invalid={error || undefined} {...rest}>
            {Array.isArray(options)
                ? options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))
                : children}
        </select>
    );
}

export default Select;
