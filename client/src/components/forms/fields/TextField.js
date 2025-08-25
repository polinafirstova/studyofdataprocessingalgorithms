import Input from '../../Input'

export default function TextField({ label,
    message,
    onChange,
    value,
    type,
    placeholder,
    className,
    onBlur,
    readOnly,
    ref
}) {
    return (
        <div className="flex flex-col gap-3">
            <span className="text-base">{label}:</span>
            <Input
                className={`${className} ${message !== '' && 'input-invalid'}`}
                onChange={onChange}
                value={value}
                type={type}
                placeholder={placeholder}
                onBlur={onBlur}
                readOnly={readOnly}
                ref={ref}
                required
            />
            {message && <label style={{ color: '#FF4B36' }}>{message}</label>}
        </div>
    )
}
