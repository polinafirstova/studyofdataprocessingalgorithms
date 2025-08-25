import { useState } from "react";
import { LiaHighlighterSolid, LiaStopwatchSolid } from "react-icons/lia";
import EditFunctionModal from '../modals/visualizationModals/EditFunctionModal';

export default function FunctionIconPanel({ visualizationFunctions, onUpdate, visibleLines, code }) {
    const [selectedFunction, setSelectedFunction] = useState(null);
    const [editModalActive, setEditModalActive] = useState(false);

    const handleIconClick = (func) => {
        setSelectedFunction(func);
        setEditModalActive(true);
    };

    const getIconsForLine = (lineNumber) => {
        const functionsData = visualizationFunctions.filter(func => func.line === lineNumber);
        if (functionsData && functionsData.length > 0) {
            return functionsData.map(func => {
                switch (func.type) {
                    case 'highlight':
                        return (
                            <LiaHighlighterSolid
                                className='cursor-pointer'
                                key={`${lineNumber}-highlight-${func.options?.highlightType || 'default'}`}
                                style={{ color: func.options?.color }}
                                onClick={() => handleIconClick(func)}
                            />
                        );
                    case 'counter':
                        return (
                            <LiaStopwatchSolid
                                className='cursor-pointer'
                                key={`${lineNumber}-counter`}
                                onClick={() => handleIconClick(func)}
                            />
                        );
                    default:
                        return null;
                }
            }).filter(icon => icon !== null);
        }
        return [];
    };

    return (
        <>
            <div className="absolute top-[48px] left-[3px] h-[100%] flex flex-col items-center justify-start gap-0">
                {visibleLines.map((line, index) => {
                    const lineNumber = visibleLines[index];
                    const icons = getIconsForLine(lineNumber);
                    return (
                        <div
                            key={line}
                            className={`h-[19px] w-7 flex items-center justify-center text-gray-500 text-sm z-10`}
                        >
                            {icons}
                        </div>
                    );
                })}
            </div>
            <EditFunctionModal
                active={editModalActive}
                setActive={setEditModalActive}
                code={code}
                functionData={selectedFunction}
                onUpdate={onUpdate}
            />
        </>
    );
}