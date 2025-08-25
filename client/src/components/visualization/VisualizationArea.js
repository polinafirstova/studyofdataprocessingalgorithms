import Bar from './Bar';
import VisualizationContainer from './VisualizationContainer';

export default function VisualizationArea({
    visualizationFunctions,
    onRun,
    onMix,
    onReset,
    onExpand,
    type,
    unsortedData,
    highlightElements,
    applyGradient,
    speed,
    setSpeed,
    error,
    counter,
    onStepBack,
    onStepForward,
    onPause,
    onPlay,
    isPaused,
    isRunning,
    sortedIndices
}) {
    const maxValue = Math.max(...unsortedData);

    return (
        <div className="flex flex-col gap-8 h-[100%]">
            <VisualizationContainer
                onRun={onRun}
                onMix={onMix}
                onReset={onReset}
                onExpand={onExpand}
                type={type}
                speed={speed}
                setSpeed={setSpeed}
                hasCounter={visualizationFunctions.find(func => func.type === 'counter')}
                counter={counter}
                onStepBack={onStepBack}
                onStepForward={onStepForward}
                onPause={onPause}
                onPlay={onPlay}
                isPaused={isPaused}
                isRunning={isRunning}
            >
                {error ? (
                    <div className='w-full h-full flex items-center justify-center text-[#c60021]'>{error}</div>
                ) : (
                    <>
                        {unsortedData.map((value, index) => {
                            let barColor = '#808080';
                            if (highlightElements?.includes(index)) {
                                const highlightFunction = visualizationFunctions.find(func => func.type === 'highlight' && func.options?.highlightType === 'compared');
                                if (highlightFunction?.options) {
                                    barColor = highlightFunction.options.color;
                                } else {
                                    barColor = '#FF9942';
                                }
                            }
                            if (sortedIndices?.length > 0 && sortedIndices?.includes(index)) {
                                const sortedHighlightFunction = visualizationFunctions.find(func => func.type === 'highlight' && func.options?.highlightType === 'sorted');
                                if (sortedHighlightFunction?.options) {
                                    barColor = sortedHighlightFunction.options.color;
                                } else {
                                    barColor = '#006638';
                                }
                            }
                            return (
                                <Bar
                                    key={index}
                                    value={value}
                                    color={barColor}
                                    applyGradient={applyGradient}
                                    arraySize={unsortedData.length}
                                    maxValue={maxValue}
                                />
                            );
                        })}
                    </>
                )}
            </VisualizationContainer>
        </div>
    );
}