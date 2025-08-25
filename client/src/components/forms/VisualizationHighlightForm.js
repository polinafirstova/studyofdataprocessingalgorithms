import { useCallback, useEffect, useState } from 'react';
import Select from 'react-select';
import Button from '../buttons/Button';
import CodeField from './fields/CodeField';
import ColorField from './fields/ColorField';
import NumberField from './fields/NumberField';
import RangeField from './fields/RangeField';

export default function VisualizationHighlightForm({ code, onSave, onDelete, buttonTitle, functionData, setActive }) {
    const [lines, setLines] = useState([]);
    const [highlightType, setHighlightType] = useState('compared');
    const [startLine, setStartLine] = useState(1);
    const [endLine, setEndLine] = useState(1);
    const [selectedLines, setSelectedLines] = useState([]);
    const [firstElement, setFirstElement] = useState('');
    const [firstElementMessage, setFirstElementMessage] = useState('');
    const [secondElementMessage, setSecondElementMessage] = useState('');
    const [secondElement, setSecondElement] = useState('');
    const [lineNumber, setLineNumber] = useState(1);
    const [selectedLine, setSelectedLine] = useState('');
    const [sortedCondition, setSortedCondition] = useState('');
    const [rangeMessage, setRangeMessage] = useState('');
    const [color, setColor] = useState(getDefaultColor(highlightType));

    const highlightTypes = [
        { value: 'compared', label: 'Сравниваемая пара' },
        { value: 'sorted', label: 'Подсветка отсортированной части' },
    ];

    function getDefaultColor(type) {
        switch (type) {
            case 'compared':
                return '#FF9942';
            case 'sorted':
                return '#006638';
            default:
                return '#808080';
        }
    }

    const handleTypeChange = (selectedOption) => {
        setHighlightType(selectedOption.value);
        setColor(getDefaultColor(selectedOption.value));
    };

    const getCode = useCallback(() => {
        setLines(code?.split('\n') || []);
    }, [code]);

    const getSelectedLines = useCallback(() => {
        const selected = [];
        if (highlightType === 'compared') {
            for (let i = startLine; i <= endLine; i++) {
                selected.push(lines[i - 1] || '');
            }
        }
        setSelectedLines(selected);
    }, [startLine, endLine, lines, highlightType]);

    const getSortedLineSelected = useCallback(() => {
        if (highlightType === 'sorted') {
            setSelectedLine(lines[lineNumber - 1].trim() || '')
        }

    }, [lineNumber, lines, highlightType]);

    useEffect(() => {
        getCode();
    }, [getCode, code]);

    useEffect(() => {
        if (lines?.length > 0) {
            getSelectedLines();
            getSortedLineSelected()
        }
    }, [getSelectedLines, lines, startLine, endLine, getSortedLineSelected, selectedLine]);

    useEffect(() => {
        if (functionData) {
            setStartLine(functionData.line || 1);
            setEndLine(functionData.line || 1);
            setFirstElement(functionData.options?.firstElement || '');
            setSecondElement(functionData.options?.secondElement || '');
            setColor(functionData.options?.color || getDefaultColor(functionData.options?.highlightType) || '#FF9942');
            setHighlightType(functionData.options?.highlightType || 'compared')
            setSortedCondition(functionData.options?.sortedCondition || '')
            setLineNumber(functionData.line || 1)
        }
    }, [functionData]);

    function checker() {
        let flag = true;
        if (highlightType === 'compared') {
            if (firstElement?.trim() === '') {
                flag = false;
                setFirstElementMessage('Заполните это поле!')
            } else {
                setFirstElementMessage('')
            }
            if (secondElement?.trim() === '') {
                flag = false;
                setSecondElementMessage('Заполните это поле!')
            } else {
                setSecondElementMessage('')
            }
        }

        return flag;
    }

    return (
        <>
            {!onDelete &&
                <div className="">
                    <Select
                        value={highlightTypes.find(type => type.value === highlightType)}
                        onChange={handleTypeChange}
                        options={highlightTypes}
                        className="w-full"
                        styles={{
                            control: (baseStyles, state) => ({
                                ...baseStyles,
                                borderColor: state.isFocused ? 'indigo-500' : 'gray-300',
                                boxShadow: state.isFocused ? '0 0 0 2px rgba(79, 70, 229, 0.5)' : 'none',
                                borderRadius: '0.75rem',
                                height: '2rem',
                            }),
                            menu: (baseStyles) => ({
                                ...baseStyles,
                                backgroundColor: 'white',
                                borderRadius: '0.75rem',
                                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                            }),
                            option: (baseStyles, { isSelected }) => ({
                                ...baseStyles,
                                backgroundColor: isSelected ? 'indigo-100' : 'white',
                                color: isSelected ? 'indigo-900' : 'black',
                                cursor: 'pointer',
                                borderRadius: '0.75rem',
                                ':hover': {
                                    backgroundColor: 'indigo-50',
                                },
                            }),
                        }}
                    />
                </div>
            }
            {highlightType === 'compared' && (
                <>
                    <RangeField
                        label={'Диапазон строк'}
                        min={startLine}
                        max={endLine}
                        setMin={setStartLine}
                        setMax={setEndLine}
                        setMessage={setRangeMessage}
                        message={rangeMessage}
                        linesLength={lines.length}
                        className={'w-[20vw]'}
                    />
                    <CodeField
                        label={'Выбранная (-ые) строка (-и)'}
                        value={selectedLines.join('\n')}
                    />
                    <div className='flex flex-row gap-8 w-[100%] items-center'>
                        <CodeField
                            label={'Индекс первого элемента'}
                            value={firstElement}
                            onChange={setFirstElement}
                            message={firstElementMessage}
                        />
                        <CodeField
                            label={'Индекс второго элемента'}
                            value={secondElement}
                            onChange={setSecondElement}
                            message={secondElementMessage}
                        />
                    </div>
                </>
            )}
            {highlightType === 'sorted' && (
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
                    <p className="w-[40vw]">
                        Пример условия для пузырьковой сортировки: <code>index &gt;= arr.length - i - 1</code>.
                    </p>
                    <CodeField
                        label={'Условие отсортированности'}
                        value={sortedCondition}
                        onChange={setSortedCondition}
                    />
                </>
            )}
            <ColorField
                label={'Цвет подсветки'}
                color={color}
                setColor={setColor}
            />
            <div className='flex flex-row gap-8 w-[100%] items-center justify-center'>
                <Button
                    className={'self-center'}
                    onClick={async () => {
                        if (checker()) {
                            let options = { color, highlightType };
                            if (highlightType === 'compared') {
                                options.firstElement = firstElement;
                                options.secondElement = secondElement;
                            } else if (highlightType === 'sorted') {
                                options.sortedCondition = sortedCondition;
                            }

                            const isSave = onSave(
                                highlightType === 'compared' ? startLine : lineNumber,
                                highlightType === 'compared' ? endLine : lineNumber,
                                color, highlightType, options
                            );
                            if (isSave) {
                                setActive(false);
                            }
                        }
                    }}
                >
                    {buttonTitle}
                </Button>
                {onDelete &&
                    <Button
                        className={'self-center'}
                        onClick={() => {
                            onDelete(
                                highlightType === 'compared' ? startLine : lineNumber,
                                highlightType === 'compared' ? endLine : lineNumber,
                                highlightType
                            )
                        }}
                    >
                        Удалить
                    </Button>
                }
            </div>
        </>
    );
}