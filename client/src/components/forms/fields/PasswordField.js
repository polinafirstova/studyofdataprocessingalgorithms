import { useState } from 'react';
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";
import Input from '../../Input';

export default function PasswordField({ label, message, onChange, value, placeholder }) {
    const [showPassword, setShowPassword] = useState(false)

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="flex flex-col gap-3">
            <span className="text-base">{label}:</span>
            <div className='relative'>
                <Input
                    className={`w-full ${message !== '' && 'input-invalid'}`}
                    onChange={onChange}
                    value={value}
                    type={showPassword ? 'text' : 'password'}
                    placeholder={placeholder}
                    required
                />
                <button
                    type="button"
                    className="absolute inset-y-0 right-0 mx-3 my-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-500 transition-shadow duration-200 rounded-full"
                    onClick={togglePasswordVisibility}
                >
                    {showPassword ?
                        <HiOutlineEyeOff className="text-primary outline-none" /> :
                        <HiOutlineEye className="text-primary outline-none" />}
                </button>
            </div>
            {message && <label style={{ color: '#FF4B36' }}>{message}</label>}
        </div>
    )
}