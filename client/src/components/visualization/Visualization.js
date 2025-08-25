import { useCallback, useEffect, useRef, useState } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';
import { executeCode, generateArray } from '../../utils/CodeExecutor';
import ArrayConfig from './ArrayConfig';
import CodeEditor from './CodeEditor';
import VisualizationArea from './VisualizationArea';

export default function Visualization({ type }) {
    const { topicID, courseID, visualizationID } = useParams();
    const rootStore = useStore();
    const [arrayType, setArrayType] = useState('generated');
    const [arraySize, setArraySize] = useState(10);
    const [manualArrayValues, setManualArrayValues] = useState('')
    const [code, setCode] = useState('');
    const [hasChanges, setHasChanges] = useState(false);
    const [initialCode, setInitialCode] = useState('');
    const [initialVisualizationFunctions, setInitialVisualizationFunctions] = useState([]);
    const [highlightedLine, setHighlightedLine] = useState(null);
    const [visualizationFunctions, setVisualizationFunctions] = useState([]);
    const [unsortedData, setUnsortedData] = useState([]);
    const [initialUnsortedData, setInitialUnsortedData] = useState([]);
    const [highlightElements, setHighlightElements] = useState([]);
    const [applyGradient, setApplyGradient] = useState(false)
    const [visualID, setVisualID] = useState('')
    const [error, setError] = useState(null)
    const [counter, setCounter] = useState(null)
    const [speed, setSpeed] = useState(1)
    const [isPaused, setIsPaused] = useState(false);
    const [isRunning, setIsRunning] = useState(false);
    const [isStepping, setIsStepping] = useState(false);
    const [sortedIndices, setSortedIndices] = useState([])
    const speedRef = useRef(1)
    const pausedRef = useRef(true);
    const statesRef = useRef([]);
    const steppingRef = useRef(true)
    const currentStepRef = useRef(0);
    speedRef.current = speed
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchVisualization() {
            if (visualizationID) {
                try {
                    const visualization = await rootStore.visualizationStore.getVisualizationByID(visualizationID);
                    if (visualization) {
                        setCode(visualization.code);
                        setVisualizationFunctions(visualization.functions);
                        setInitialCode(visualization.code);
                        setInitialVisualizationFunctions(visualization.functions);
                        if (visualization.functions.find(func => func.type === 'counter')) {
                            setCounter(0)
                        }
                    }
                    setHasChanges(false)
                } catch (error) {
                    console.error("Error loading visualization:", error);
                }
            } else {
                setCode(`function functionName(arrayName) {\n  // Your code here\n}`);
                setVisualizationFunctions([]);
                setInitialCode(code);
                setInitialVisualizationFunctions([]);
                setHasChanges(false)
            }
        }

        async function fetchVisualizationByTopicID() {
            try {
                const visualization = await rootStore.visualizationStore.getVisualizationByTopicID(topicID);
                if (visualization) {
                    setVisualID(visualization._id)
                    setCode(visualization.code);
                    setVisualizationFunctions(visualization.functions);
                    setInitialCode(visualization.code);
                    setInitialVisualizationFunctions(visualization.functions);
                    setHasChanges(false)
                    if (visualization.functions.find(func => func.type === 'counter')) {
                        setCounter(0)
                    }
                }
            } catch (error) {
                console.error("Error loading visualization:", error);
            }
        }

        if ((type === 'editor' || type === 'view') && topicID) {
            fetchVisualization();
        }

        if (type === 'preview' && topicID) {
            fetchVisualizationByTopicID()
        }
    }, [visualizationID, topicID, type, rootStore.visualizationStore]);

    useEffect(() => {
        const hasCodeChanged = code !== initialCode;
        const hasFunctionsChanged = JSON.stringify(visualizationFunctions) !== JSON.stringify(initialVisualizationFunctions);

        if (hasCodeChanged || hasFunctionsChanged) {
            setHasChanges(true);
        } else {
            setHasChanges(false);
        }
    }, [code, visualizationFunctions, initialCode, initialVisualizationFunctions]);


    useEffect(() => {
        handleGenerateArray();
    }, [arraySize]);

    const handleCodeChange = useCallback((newCode) => {
        setCode(newCode);
    }, [rootStore, topicID, visualizationFunctions]);

    const handleGenerateArray = () => {
        setError(null)
        const newArray = generateArray(arraySize);
        setUnsortedData(newArray);
        setInitialUnsortedData([...newArray]);
        setApplyGradient(false);
        setCounter(null)
        setSortedIndices([])
    };

    const visualizeStep = async () => {
        if (!steppingRef.current) {
            if (pausedRef.current || currentStepRef.current >= statesRef.current.length) {
                return;
            }
        }
        const { array, lineNumber, firstElement, secondElement, sortedIndices, counter } = statesRef.current[currentStepRef.current];

        setUnsortedData([...array]);
        if (type === 'editor' || type === 'view') {
            setHighlightedLine(lineNumber);
        }
        if (firstElement || secondElement) {
            setHighlightElements([parseInt(firstElement), parseInt(secondElement)]);
        } else {
            setHighlightElements([]);
        }
        setSortedIndices(sortedIndices)

        if (counter !== null) {
            setCounter(counter);
        }

        await new Promise(resolve => setTimeout(resolve, 500 / speedRef.current));
    };

    const runVisualization = async () => {
        for (let i = currentStepRef.current; i < statesRef.current.length; i++) {
            currentStepRef.current = i;
            if (pausedRef.current) {
                break;
            }

            await visualizeStep();
        }

        if (!pausedRef.current) {
            setApplyGradient(true);
            setTimeout(() => {
                setApplyGradient(false);
                setIsRunning(false)
                setHighlightedLine(null)
                setSortedIndices([])
            }, 500);
        }
    };

    const handleSortArray = async () => {
        setApplyGradient(false);
        pausedRef.current = false;
        setIsPaused(false);
        currentStepRef.current = 0;
        setSortedIndices([]);

        try {
            console.log(visualizationFunctions)
            setIsRunning(true);
            const { states, errorMessage } = await executeCode(code, unsortedData, visualizationFunctions);

            if (errorMessage) {
                setError(errorMessage);
                setIsRunning(false)
                return;
            }

            statesRef.current = states;

            await runVisualization();
        } catch (error) {
            console.error("Error executing code:", error);
            setError(error.message);
            setIsRunning(false)
        } finally {
            if (type !== 'preview') {
                setHighlightedLine(null);
            }
            setIsRunning(false)
        }
    };

    const handleResetArray = () => {
        setUnsortedData([...initialUnsortedData]);
        setApplyGradient(false)
        setCounter(null)
        statesRef.current = []
        setHighlightElements(null)
        setHighlightedLine(null)
    };

    const handleStepBack = async () => {
        if (statesRef.current.length === 0) return
        setIsStepping(true)
        handlePause()
        if (currentStepRef.current > 1) {
            currentStepRef.current = currentStepRef.current - 2;
            await visualizeStep();
            currentStepRef.current++
        } else if (currentStepRef.current === 1) {
            currentStepRef.current = currentStepRef.current - 1;
            await visualizeStep();
            setIsStepping(false)
            setIsRunning(false)
            setIsPaused(false)
        }
    };

    const handleStepForward = async () => {
        if (statesRef.current.length === 0) {
            try {
                setIsRunning(true);
                const { states, errorMessage } = await executeCode(code, unsortedData, visualizationFunctions);

                if (errorMessage) {
                    setError(errorMessage);
                    setIsRunning(false);
                    return;
                }
                statesRef.current = states;
                currentStepRef.current = 0
                console.log(currentStepRef.current)
                await visualizeStep();
                setIsStepping(true)
                handlePause()
                currentStepRef.current++
            } catch (error) {
                console.error("Error executing code:", error);
                setError(error.message);
            }
        } else if (currentStepRef.current < statesRef.current.length) {
            await visualizeStep();
            currentStepRef.current++;
            if (currentStepRef.current === statesRef.current.length) {
                setIsStepping(false)
                setApplyGradient(true);
                setTimeout(() => {
                    setApplyGradient(false);
                    setIsRunning(false)
                    setHighlightedLine(null)
                    setSortedIndices([])
                }, 500);
            }
        } else {
            setIsStepping(false);
        }
    };

    const handlePause = () => {
        pausedRef.current = true;
        steppingRef.current = true;
        setIsPaused(true);
        setIsRunning(true)
        setIsStepping(true)
    };

    const handlePlay = () => {
        pausedRef.current = false;
        setIsPaused(false);
        setIsRunning(true)
        setIsStepping(false)

        if (statesRef.current.length > 0) {
            runVisualization();
        } else {
            handleSortArray()
        }
    };

    const handleHighlight = useCallback((startLine, endLine, color, highlightType, options) => {
        const highlightOptions = { color, highlightType, ...options };

        setVisualizationFunctions(prevFunctions => {
            const updatedFunctions = [...prevFunctions];
            for (let lineNumber = startLine; lineNumber <= endLine; lineNumber++) {
                const existingFunctionIndex = updatedFunctions.findIndex(
                    func => func.line === lineNumber && func.type === 'highlight'
                );

                if (existingFunctionIndex !== -1) {
                    updatedFunctions[existingFunctionIndex] = {
                        ...updatedFunctions[existingFunctionIndex],
                        line: lineNumber,
                        type: 'highlight',
                        options: highlightOptions
                    };
                } else {
                    updatedFunctions.push({ line: lineNumber, type: 'highlight', options: highlightOptions });
                }
            }
            return updatedFunctions;
        });
        return true;
    }, [setVisualizationFunctions]);

    const handleCounter = useCallback((lineNumber) => {
        setVisualizationFunctions(prevFunctions => {
            const updatedFunctions = [...prevFunctions];
            const existingFunctionIndex = updatedFunctions.findIndex(
                func => func.line === lineNumber && func.type === 'counter'
            );

            if (existingFunctionIndex !== -1) {
                updatedFunctions[existingFunctionIndex] = {
                    ...updatedFunctions[existingFunctionIndex],
                    line: lineNumber,
                    type: 'counter',
                };
            } else {
                updatedFunctions.push({ line: lineNumber, type: 'counter' });
            }
            return updatedFunctions;
        });
        return true;
    }, [setVisualizationFunctions]);

    const handleUpdate = (startLine, endLine, type, options, highlightType) => {
        console.log(startLine, endLine, type, options, highlightType)
        for (let lineNumber = startLine; lineNumber <= endLine; lineNumber++) {
            setVisualizationFunctions((prevFunctions) => {
                if (!options) {
                    return prevFunctions.filter((func) => !(func.line === lineNumber && func.type === type && func.options?.highlightType === highlightType));
                } else {
                    return prevFunctions.map((func) => {
                        if (func.line === lineNumber && func.type === type && func.options?.highlightType === highlightType) {
                            return { line: lineNumber, type, options };
                        } else {
                            return func;
                        }
                    });
                }
            });
        }
        return true;
    };

    const handleSave = useCallback(async () => {
        try {
            if (visualizationID) {
                console.log(visualizationFunctions)
                await rootStore.visualizationStore.updateVisualization(visualizationID, code, visualizationFunctions);
            } else {
                await rootStore.visualizationStore.createVisualization(topicID, code, visualizationFunctions);
            }
            setInitialCode(code);
            setInitialVisualizationFunctions(visualizationFunctions);
            setHasChanges(false)
        } catch (error) {
            console.error("Error saving visualization:", error);
        }
    }, [topicID, code, visualizationFunctions, rootStore.visualizationStore]);

    const handleDelete = async () => {
        try {
            const isDelete = await rootStore.visualizationStore.deleteVisualization(topicID)
            if (isDelete) {
                navigate(`/courses/${courseID}/topics/${topicID}`)
            }
        } catch (error) {
            console.error("Error deleting visualization:", error);
        }
    };

    return (
        <div className="flex flex-col h-full">
            {(type === 'editor' || type === 'view') &&
                <ArrayConfig
                    arrayType={arrayType}
                    setArrayType={setArrayType}
                    arraySize={arraySize}
                    setArraySize={setArraySize}
                    manualArrayValues={manualArrayValues}
                    setManualArrayValues={setManualArrayValues}
                    onSave={(data) => setUnsortedData(data)}
                />
            }
            {type !== 'preview' ?
                <PanelGroup direction="horizontal" className="h-[100%]">
                    <Panel className='w-1/2 p-4 border-r border-primary-200'>
                        <CodeEditor
                            onCodeChange={handleCodeChange}
                            code={code}
                            onBack={() => navigate(`/courses/${courseID}/topics/${topicID}`)}
                            onRun={handleSortArray}
                            onReset={handleResetArray}
                            onMix={handleGenerateArray}
                            onHighlight={handleHighlight}
                            onCount={handleCounter}
                            onDelete={handleDelete}
                            highlightedLine={highlightedLine}
                            visualizationFunctions={visualizationFunctions}
                            onSave={handleSave}
                            onUpdate={handleUpdate}
                            speed={speed}
                            setSpeed={setSpeed}
                            type={type}
                            hasChanges={hasChanges}
                            onStepBack={handleStepBack}
                            onStepForward={handleStepForward}
                            onPause={handlePause}
                            onPlay={handlePlay}
                            isPaused={isPaused}
                            isRunning={isRunning}
                        />
                    </Panel>
                    <PanelResizeHandle className="flex items-center justify-center bg-secondary-200 cursor-ew-resize" />
                    <Panel className={`w-1/2 p-4 border-l border-primary-200`}>
                        <VisualizationArea
                            visualizationFunctions={visualizationFunctions}
                            onRun={handleSortArray}
                            onMix={handleGenerateArray}
                            onReset={handleResetArray}
                            onExpand={() => { }}
                            type={type}
                            unsortedData={unsortedData}
                            highlightElements={highlightElements}
                            applyGradient={applyGradient}
                            error={error}
                            counter={counter}
                            sortedIndices={sortedIndices}
                        />
                    </Panel>
                </PanelGroup> :
                <div className='self-center h-[400px] w-[800px]'>
                    <VisualizationArea
                        visualizationFunctions={visualizationFunctions}
                        onRun={handleSortArray}
                        onMix={handleGenerateArray}
                        onReset={handleResetArray}
                        onExpand={() => navigate(`/courses/${courseID}/topics/${topicID}/visualization/${visualizationID ? visualizationID : visualID}`)}
                        type={type}
                        speed={speed}
                        setSpeed={setSpeed}
                        unsortedData={unsortedData}
                        highlightElements={highlightElements}
                        applyGradient={applyGradient}
                        error={error}
                        counter={counter}
                        onStepBack={handleStepBack}
                        onStepForward={handleStepForward}
                        onPause={handlePause}
                        onPlay={handlePlay}
                        isPaused={isPaused}
                        isRunning={isRunning}
                        sortedIndices={sortedIndices}
                    />
                </div>
            }
        </div>
    );
}