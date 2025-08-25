export default function Bar({ value, color, applyGradient, arraySize, maxValue }) {
    const percentage = (value / maxValue) * 99;

    const barStyle = {
        position: 'relative',
        width: '90%',
        height: `${percentage}%`,
        backgroundColor: color,
        borderRadius: '10px',
        transition: 'background-color 0.3s',
        overflow: 'hidden',
    };

    const gradientStyle = {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.2))',
        opacity: applyGradient ? 1 : 0,
        transition: 'opacity 0.5s ease-in-out',
        borderRadius: '10px',
    };

    return (
        <div className='flex flex-col items-center justify-end gap-1 h-[100%] w-[100%]'>
            <div className='w-[90%] h-full relative flex items-end'>
                <div style={barStyle}>
                    <div style={gradientStyle} />
                </div>
            </div>
            {arraySize < 20 && <span className='text-lg'>{value}</span>}
        </div>
    );
}