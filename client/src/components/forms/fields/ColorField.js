import { useEffect, useRef, useState } from 'react';
import { ChromePicker } from 'react-color';
import ColorPreview from '../../ui/ColorPreview';

export default function ColorField({ label, color, setColor, className }) {
    const [showColorPicker, setShowColorPicker] = useState(false);
    const pickerRef = useRef(null);

    const handleClickOutside = (event) => {
        if (pickerRef.current && !pickerRef.current.contains(event.target)) {
            setShowColorPicker(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className={`flex flex-row gap-3 w-[100%] ${className}`}>
            <span className='text-base'>{label}:</span>
            <ColorPreview color={color} onClick={() => setShowColorPicker(!showColorPicker)} />
            {showColorPicker && (
                <div
                    className='absolute top-[50%] left-[50%] translate-x-[-40%] translate-y-[-30%]'
                    ref={pickerRef}
                >
                    <ChromePicker
                        color={color}
                        onChangeComplete={(newColor) => setColor(newColor.hex)}
                    />
                </div>
            )}
        </div>
    )
}