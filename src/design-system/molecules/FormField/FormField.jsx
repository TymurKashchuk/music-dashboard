import './FormField.css';

function FormField({
    label,
    htmlFor,
    error,
    children,
    className = '',
}) {
    const classes = ['ds-field', className].filter(Boolean).join(' ');

    return (
        <div className={classes}>
            {label && (
                <label className="ds-field__label" htmlFor={htmlFor}>
                    {label}
                </label>
            )}
            {children}
            {error && (
                <span className="ds-field__error" role="alert">
                    {error}
                </span>
            )}
        </div>
    );
}

export default FormField;
