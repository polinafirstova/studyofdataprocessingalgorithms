import { useState } from "react";
import { BsArrowsAngleExpand, BsShuffle } from "react-icons/bs";
import { LiaHighlighterSolid, LiaStopwatchSolid } from "react-icons/lia";
import {
    VscArrowLeft,
    VscCheck,
    VscCircleFilled,
    VscDebugRestart,
    VscDebugStart,
    VscEdit,
    VscLoading,
    VscTrash
} from "react-icons/vsc";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../contexts/StoreContext";
import CounterModal from "../modals/visualizationModals/CounterModal";
import DeleteVisualizationModal from '../modals/visualizationModals/DeleteVisualizationModal';
import HighlightModal from '../modals/visualizationModals/HighlightModal';
import SpeedControl from "../ui/SpeedControl";
import StepControls from "../ui/StepControls";
import TooltipIcon from '../ui/TooltipIcon';

export default function CodeEditorToolbar({ onBack,
    onRun,
    onReset,
    onMix,
    onHighlight,
    onCount,
    onDelete,
    onSave,
    onExpand,
    type,
    speed,
    setSpeed,
    hasChanges,
    code,
    onStepBack,
    onStepForward,
    onPause,
    onPlay,
    isPaused,
    isRunning
}) {
    const rootStore = useStore()
    const navigate = useNavigate()
    const [highlightModalActive, setHighlightModalActive] = useState(false);
    const [counterModalActive, setCounterModalActive] = useState(false);
    const [deleteModalActive, setDeleteModalActive] = useState(false);

    return (
        <div className='flex flex-row items-center justify-start gap-4 flex-wrap bg-secondary-500 px-10 py-2 rounded-full text-primary'>
            {type === 'editor' &&
                <TooltipIcon
                    tooltipText='Есть изменения'
                    icon={<VscCircleFilled className='absolute -left-5 top-1/2 transform -translate-y-1/2' size={19} />}
                    onClick={onBack}
                    className={`!cursor-default z-10 ${hasChanges ? 'opacity-100' : 'opacity-0'}`}
                />
            }
            {(type === 'editor' || type === 'view') &&
                <TooltipIcon
                    tooltipText='Вернуться назад'
                    icon={<VscArrowLeft size={19} />}
                    onClick={onBack}
                />
            }
            {isRunning ? (
                <TooltipIcon
                    tooltipText='Выполнение алгоритма'
                    icon={<VscLoading className={'animate-spin'} size={19} />}
                    onClick={() => { }}
                />
            ) : (
                <TooltipIcon
                    tooltipText='Запустить код'
                    icon={<VscDebugStart size={21} />}
                    onClick={onRun}
                />
            )}
            <TooltipIcon
                tooltipText='Сбросить'
                icon={<VscDebugRestart size={19} />}
                onClick={onReset}
            />
            <TooltipIcon
                tooltipText='Перемешать'
                icon={<BsShuffle size={17} />}
                onClick={onMix}
            />
            <SpeedControl speed={speed} setSpeed={setSpeed} />
            {(type === 'view' || type === 'editor') &&
                <StepControls
                    onStepBack={onStepBack}
                    onStepForward={onStepForward}
                    onPause={onPause}
                    onPlay={onPlay}
                    isPaused={isPaused}
                />
            }
            {type === 'editor' &&
                <>
                    <TooltipIcon
                        tooltipText='Подсветка элементов'
                        icon={<LiaHighlighterSolid size={19} />}
                        onClick={() => setHighlightModalActive(true)}
                    />
                    <HighlightModal
                        active={highlightModalActive}
                        setActive={setHighlightModalActive}
                        code={code}
                        onHighlight={onHighlight}
                    />
                    <TooltipIcon
                        tooltipText='Счетчик итераций'
                        icon={<LiaStopwatchSolid size={24} />}
                        onClick={() => setCounterModalActive(true)}
                    />
                    <CounterModal
                        active={counterModalActive}
                        setActive={setCounterModalActive}
                        code={code}
                        onCount={onCount}
                    />
                    <TooltipIcon
                        tooltipText='Удалить'
                        icon={<VscTrash size={22} />}
                        onClick={() => setDeleteModalActive(true)}
                    />
                    <DeleteVisualizationModal
                        active={deleteModalActive}
                        setActive={setDeleteModalActive}
                        onDelete={onDelete}
                    />
                    <TooltipIcon
                        tooltipText='Сохранить изменения'
                        icon={<VscCheck size={19} />}
                        onClick={onSave}
                    />
                </>
            }
            {(type === 'view' && (rootStore.userStore.isAdmin || rootStore.userStore.isTeacher)) &&
                <TooltipIcon
                    tooltipText='Редактировать'
                    icon={<VscEdit size={19} />}
                    onClick={() => navigate('edit')}
                />
            }
            {(type === 'preview') &&
                <TooltipIcon
                    tooltipText='Увеличить'
                    icon={<BsArrowsAngleExpand size={19} />}
                    onClick={onExpand}
                />
            }
        </div>
    );
}