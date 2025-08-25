
export default function Input({ type, placeholder, value, className, onChange, pattern, onBlur, readOnly, ref, required }) {
    const baseClasses = `text-base rounded-full border border-primary px-3 py-1 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-500 transition-shadow duration-200 ${className}`;

    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            className={baseClasses}
            onChange={onChange}
            pattern={pattern}
            onBlur={onBlur}
            readOnly={readOnly}
            ref={ref}
            required={required}
        />
    )
}