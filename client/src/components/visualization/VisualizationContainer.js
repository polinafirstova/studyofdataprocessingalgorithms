import CodeEditorToolbar from "./CodeEditorToolbar";

export default function VisualizationContainer({
    children,
    onRun,
    onMix,
    onReset,
    onExpand,
    type,
    speed,
    setSpeed,
    hasCounter,
    counter,
    onStepBack,
    onStepForward,
    onPause,
    onPlay,
    isPaused
}) {
    return (
        <div
            className={`h-[100%] w-full border border-secondary rounded-3xl bg-white p-2 flex flex-col items-start justify-center`}>
            <div className="flex flex-row w-full justify-between items-center">
                {type === 'preview' &&
                    <CodeEditorToolbar
                        onRun={onRun}
                        onMix={onMix}
                        onReset={onReset}
                        onExpand={onExpand}
                        type={type}
                        speed={speed}
                        setSpeed={setSpeed}
                        onStepBack={onStepBack}
                        onStepForward={onStepForward}
                        onPause={onPause}
                        onPlay={onPlay}
                        isPaused={isPaused}
                    />
                }
                {hasCounter &&
                    <div className='flex flex-row items-center justify-end self-end gap-4 flex-wrap bg-secondary-500 p-2 rounded-full text-primary'>
                        Количество итераций: {counter ? counter : 0}
                    </div>
                }
            </div>
            <div className="w-full h-[100%] flex flex-row items-center justify-center">
                {children}
            </div>
        </div>
    );
}
