import {
    VscDebugContinue,
    VscDebugPause,
    VscDebugReverseContinue,
    VscRunAll
} from 'react-icons/vsc';
import TooltipIcon from "./TooltipIcon";

export default function StepControls({ onStepBack, onStepForward, onPause, onPlay, isPaused }) {
    return (
        <div className="flex flex-row justify-between self-center items-center h-[100%]">
            <TooltipIcon
                tooltipText='Шаг назад'
                icon={<VscDebugReverseContinue size={19} />}
                onClick={onStepBack}
            />
            {isPaused ? (
                <TooltipIcon
                    tooltipText='Продолжить'
                    icon={<VscRunAll size={21} />}
                    onClick={onPlay}
                />
            ) : (
                <TooltipIcon
                    tooltipText='Пауза'
                    icon={<VscDebugPause size={21} />}
                    onClick={onPause}
                />
            )}
            <TooltipIcon
                tooltipText='Шаг вперед'
                icon={<VscDebugContinue size={19} />}
                onClick={onStepForward}
            />
        </div>
    );
}