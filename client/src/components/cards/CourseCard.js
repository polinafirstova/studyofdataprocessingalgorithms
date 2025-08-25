import { useState } from 'react';

export default function CourseCard({ course, progress, isCompleted, onContinue, onShowStatistics, onGoToCourse }) {
    const [isHovered, setIsHovered] = useState(false);
    const [hoveredButton, setHoveredButton] = useState(null);

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setHoveredButton(null);
    };

    const progressPercentage = progress ? progress.toFixed(1).replace('.', ',') : 0;

    return (
        <div
            className="relative border-2 border-secondary rounded-[2rem] p-4 flex flex-col gap-4 h-56 cursor-pointer bg-white overflow-hidden transition-shadow duration-200"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <h1 className='text-lg font-semibold overflow-hidden text-ellipsis whitespace-nowrap text-primary'>{course?.title}</h1>
            <p className={`text-base overflow-hidden text-ellipsis ${progress ? 'line-clamp-3' : 'line-clamp-6'}`}>{course?.description}</p>
            {progress && (
                <div className='mt-4'>
                    <div className='h-2 bg-secondary-500 rounded-full'>
                        <div
                            className='h-full bg-primary-800 rounded-full'
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <span className='text-sm text-right block mt-1 text-primary'>{`${progressPercentage}% завершено`}</span>
                </div>
            )}
            <div
                className={`absolute top-0 left-0 w-full h-full flex rounded-[2rem] z-10 transition-opacity duration-200 ease-in-out ${isHovered ? 'opacity-100' : 'opacity-0'}`}
            >
                {isCompleted ? (
                    <>
                        <button
                            className={`w-1/2 flex items-center justify-center text-primary font-bold text-xl bg-secondary-900 hover:bg-primary-900 hover:text-secondary transition-colors duration-200 rounded-bl-[2rem]`}
                            onClick={() => onGoToCourse(course._id)}
                            onMouseEnter={() => setHoveredButton('overview')}
                            onMouseLeave={() => setHoveredButton(null)}
                        >
                            Обзор
                        </button>
                        <button
                            className={`w-1/2 flex items-center justify-center text-primary font-bold text-xl bg-secondary-900 hover:bg-primary-900 hover:text-secondary transition-colors duration-200 rounded-br-[2rem]`}
                            onClick={() => onShowStatistics(course._id)}
                            onMouseEnter={() => setHoveredButton('statistics')}
                            onMouseLeave={() => setHoveredButton(null)}
                        >
                            Статистика
                        </button>
                    </>
                ) : progress ? (
                    <>
                        <button
                            className={`w-1/2 flex items-center justify-center text-primary font-bold text-xl bg-secondary-900 hover:bg-primary-900 hover:text-secondary transition-colors duration-200 rounded-bl-[2rem]`}
                            onClick={() => onGoToCourse(course._id)}
                            onMouseEnter={() => setHoveredButton('overview')}
                            onMouseLeave={() => setHoveredButton(null)}
                        >
                            Обзор
                        </button>
                        <button
                            className={`w-1/2 flex items-center justify-center text-primary font-bold text-xl bg-secondary-900 hover:bg-primary-900 hover:text-secondary transition-colors duration-200 rounded-br-[2rem]`}
                            onClick={() => onContinue(course._id)}
                            onMouseEnter={() => setHoveredButton('continue')}
                            onMouseLeave={() => setHoveredButton(null)}
                        >
                            Продолжить
                        </button>
                    </>
                ) : (
                    <button
                        className="w-full h-full flex items-center justify-center font-bold text-xl rounded-[2rem] hover:bg-primary-900 hover:text-secondary transition-colors duration-200"
                        onClick={() => onGoToCourse(course._id)}
                    >
                        Обзор
                    </button>
                )}
            </div>
        </div>
    );
}