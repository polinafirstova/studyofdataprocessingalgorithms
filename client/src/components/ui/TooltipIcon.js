export default function TooltipIcon({ icon, tooltipText, color, onClick, className }) {
    return (
        <div className={`relative inline-block group cursor-pointer ${className}`} onClick={onClick ? onClick : ''}>
            <span className={`text-${color}`}>
                {icon}
            </span>
            <span className="z-10 absolute left-1/2 transform -translate-x-1/2 mt-2 p-2 bg-primary-800 text-secondary text-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none group-hover:pointer-events-auto">
                {tooltipText}
            </span>
        </div>
    );
}