import { useCallback, useEffect, useState } from 'react';
import Button from "../buttons/Button";
import CodeField from "./fields/CodeField";
import NumberField from "./fields/NumberField";

export default function VisualizationCounterForm({ code, onSave, onDelete, buttonTitle, functionData, setActive }) {
    const [lineNumber, setLineNumber] = useState(1)
    const [lines, setLines] = useState([]);
    const [selectedLine, setSelectedLine] = useState('')

    const getCode = useCallback(() => {
        setLines(code?.split('\n').map(line => line.trim()) || []);
    }, [code]);

    useEffect(() => {
        getCode();
    }, [getCode, code]);

    useEffect(() => {
        if (lines?.length > 0) {
            setSelectedLine(lines[lineNumber - 1] || '');
        }
    }, [lines, lineNumber]);

    useEffect(() => {
        if (functionData) {
            setLineNumber(functionData.line || 1);
        }
    }, [functionData]);

    return (
        <>
            <NumberField
                label={`Номер строки`}
                value={lineNumber}
                setValue={setLineNumber}
                min={1}
                max={lines.length}
                className={'w-[40vw]'}
            />
            <CodeField
                label={'Выбранная строка'}
                value={selectedLine}
            />
            <div className='flex flex-row gap-8 w-[100%] items-center justify-center'>
                <Button
                    className={'self-center'}
                    onClick={async () => {
                        if (lineNumber && selectedLine) {
                            const isSave = onSave(lineNumber)
                            if (isSave) {
                                setActive(false)
                            }
                        }
                    }}
                >
                    {buttonTitle}
                </Button>
                {onDelete &&
                    <Button
                        className={'self-center'}
                        onClick={() => onDelete(lineNumber)}
                    >
                        Удалить
                    </Button>
                }
            </div>
        </>
    )
}
