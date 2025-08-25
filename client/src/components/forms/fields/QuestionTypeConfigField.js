import NumberField from './NumberField';

export default function QuestionTypeConfigField({
    label,
    min,
    max,
    setMin,
    setMax,
    setError,
    error,
    className
}) {
    const handleMinChange = (value) => {
        setMin(value);
        if (max < value) {
            setMax(value);
        } else {
            setError('');
        }
    };

    const handleMaxChange = (value) => {
        setMax(value);
        if (value < min) {
            setMin(value);
        } else {
            setError('');
        }
    };

    return (
        <div>
            <div className={`flex gap-4 ${className}`}>
                <NumberField
                    label={`${label} (мин)`}
                    value={min}
                    setValue={handleMinChange}
                    className="w-[100%]"
                />
                <NumberField
                    label={`${label} (макс)`}
                    value={max}
                    setValue={handleMaxChange}
                    className="w-full"
                />
            </div>
            {error && <label style={{ color: '#FF4B36' }}>{error}</label>}
        </div>
    );
}