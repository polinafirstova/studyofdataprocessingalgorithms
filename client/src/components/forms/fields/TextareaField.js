import { useState } from 'react';
import {
    VscEdit,
    VscPreview
} from "react-icons/vsc";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import TooltipIcon from '../../ui/TooltipIcon';

export default function TextareaField({ label, message, onChange, value, placeholder, className, markdown }) {
    const [previewMode, setPreviewMode] = useState(false);

    return (
        <div className="flex flex-col gap-3">
            <div className='flex flex-row gap-3 items-center'>
                {label && <span className="text-base">{label}:</span>}
                {markdown && (<>
                    {previewMode ?
                        <TooltipIcon
                            tooltipText='Редактировать'
                            icon={<VscEdit size={22} className="text-primary" />}
                            onClick={() => { setPreviewMode(!previewMode) }}
                        /> :
                        <TooltipIcon
                            tooltipText='Предпросмотр'
                            icon={<VscPreview size={24} className="text-primary" />}
                            onClick={() => { setPreviewMode(!previewMode) }}
                        />
                    }
                </>)}
            </div>
            {markdown && previewMode ? (
                <div className="prose">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
                </div>
            ) : (
                <textarea
                    className={`h-[50vh] ${className} ${message !== '' && 'input-invalid'} text-base border border-primary rounded-3xl p-2 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-500 transition-shadow duration-200`}
                    onChange={onChange}
                    value={value}
                    placeholder={placeholder}
                    required
                />
            )}
            {message && <label style={{ color: '#FF4B36' }}>{message}</label>}
        </div>
    );
}