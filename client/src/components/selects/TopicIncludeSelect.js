import React from 'react'
import { FaRegDotCircle } from "react-icons/fa"

export default function TopicIncludeSelect({ include, setInclude }) {
    return (
        <div className="flex items-center space-x-4">
            {[
                { value: true, label: 'Включить' },
                { value: false, label: 'Исключить' },
            ].map(({ value, label }) => (
                <label key={value} className="flex items-center cursor-pointer">
                    <input
                        type="radio"
                        name="include"
                        value={value}
                        checked={include === value}
                        onChange={() => setInclude(value)}
                        className="absolute -z-10 opacity-0"
                    />
                    <FaRegDotCircle className={`w-6 h-6 ${include === value ? 'text-blue-600' : 'text-black'}`} />
                    <span className="ml-2">{label}</span>
                </label>
            ))}
        </div>
    )
}
