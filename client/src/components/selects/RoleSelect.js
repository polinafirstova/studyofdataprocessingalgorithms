import React from 'react'
import { FaRegDotCircle } from "react-icons/fa"

export default function RoleSelect({ role, setRole }) {
    return (
        <div className="flex flex-col gap-3">
            <span className="text-base">Роль пользователя:</span>
            <div className="flex items-center space-x-4">
                {[
                    { value: 'student', label: 'Студент' },
                    { value: 'teacher', label: 'Преподаватель' },
                    { value: 'admin', label: 'Администратор' },
                ].map(({ value, label }) => (
                    <label key={value} className="flex items-center cursor-pointer">
                        <input
                            type="radio"
                            name="role"
                            value={value}
                            checked={role === value}
                            onChange={() => setRole(value)}
                            className="absolute -z-10 opacity-0"
                        />
                        <FaRegDotCircle className={`w-6 h-6 ${role === value ? 'text-blue-600' : 'text-black'}`} />
                        <span className="ml-2">{label}</span>
                    </label>
                ))}
            </div>
        </div>
    )
}
