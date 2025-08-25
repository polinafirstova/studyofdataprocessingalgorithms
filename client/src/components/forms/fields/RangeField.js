import NumberField from './NumberField';

export default function RangeField({
    label,
    min,
    max,
    setMin,
    setMax,
    setMessage,
    message,
    linesLength,
    className
}) {
    const handleMinChange = (value) => {
        const parsedValue = parseInt(value, 10);
        if (isNaN(parsedValue)) {
            setMin(min);
            return;
        }

        setMin(parsedValue);

        if (max < parsedValue) {
            setMax(parsedValue);
        }

        if (parsedValue < 1) {
            setMin(1);
        }
        setMessage('');
    };

    const handleMaxChange = (value) => {
        const parsedValue = parseInt(value, 10);
        if (isNaN(parsedValue)) {
            setMax(max);
            return;
        }

        setMax(parsedValue);

        if (min > parsedValue) {
            setMin(parsedValue);
        }

        if (parsedValue > linesLength) {
            setMax(linesLength);
        }
        setMessage('');
    };

    return (
        <div>
            <div className={`flex gap-4`}>
                <NumberField
                    label={`${label} (от)`}
                    value={min}
                    setValue={handleMinChange}
                    className={className}
                    min={1}
                    max={linesLength}
                />
                <NumberField
                    label={`${label} (до)`}
                    value={max}
                    setValue={handleMaxChange}
                    className={className}
                    min={1}
                    max={linesLength}
                />
            </div>
            {message && <label style={{ color: '#FF4B36' }}>{message}</label>}
        </div>
    );
}