import { useEffect, useRef, useState } from 'react';
import { HiOutlineChevronDown, HiOutlineChevronUp } from "react-icons/hi";
import Input from '../../Input';

export default function NumberField({ label, value, setValue, className, min = 0, max = 10, step = 1, hideMessage }) {
    const [message, setMessage] = useState('');
    const [inputValue, setInputValue] = useState(value);
    const inputRef = useRef(null);

    const checker = (val) => {
        if (isNaN(val)) {
            setMessage(`Введите число от ${min} до ${max}`);
            return min;
        }

        const parsedVal = parseFloat(val);

        if (parsedVal < min) {
            setMessage(`Значение должно быть не меньше ${min}`);
            return min;
        }

        if (parsedVal > max) {
            setMessage(`Значение должно быть не больше ${max}`);
            return max;
        }

        setMessage('');
        return parsedVal;
    };

    const handleBlur = () => {
        let newValue;

        if (inputValue === '') {
            newValue = min;
        } else {
            newValue = checker(inputValue);
        }

        setValue(newValue);
        setInputValue(newValue);
    };

    useEffect(() => {
        setInputValue(value);
    }, [value]);

    const handleChange = (e) => {
        const newValue = e.target.value;
        setInputValue(newValue);
        setMessage('');
    };

    const increment = () => {
        let newValue = parseFloat((inputValue + step).toFixed(2));
        newValue = checker(newValue);
        setValue(newValue);
        setInputValue(newValue);
    };

    const decrement = () => {
        let newValue = parseFloat((inputValue - step).toFixed(2));
        newValue = checker(newValue);
        setValue(newValue);
        setInputValue(newValue);
    };

    return (
        <div className={`flex flex-col gap-3 ${className}`}>
            <span className="text-base">{label}:</span>
            <div className="relative">
                <Input
                    ref={inputRef}
                    className={`${className} ${message !== '' && 'outline-error'} pr-5`}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={inputValue}
                    pattern="[0-9]*"
                    required
                />
                <div className="absolute top-0 right-0 h-full flex flex-col justify-center items-center">
                    <button
                        type="button"
                        onClick={increment}
                        className="-mb-1 pr-1 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-500 transition-shadow duration-200"
                    >
                        <HiOutlineChevronUp className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        onClick={decrement}
                        className="-mt-1 pr-1 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-500 transition-shadow duration-200"
                    >
                        <HiOutlineChevronDown className="h-5 w-5" />
                    </button>
                </div>
            </div>
            {(!hideMessage && message) && <label style={{ color: '#FF4B36' }}>{message}</label>}
        </div>
    );
}