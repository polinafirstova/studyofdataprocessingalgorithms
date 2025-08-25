import Editor from '@monaco-editor/react';
import { useEffect, useRef, useState } from 'react';
import CodeEditorToolbar from './CodeEditorToolbar';
import FunctionIconPanel from './FunctionIconPanel';

export default function CodeEditor({
    onCodeChange,
    code,
    onBack,
    onRun,
    onReset,
    onMix,
    onHighlight,
    highlightedLine,
    visualizationFunctions,
    onSave,
    onCount,
    onDelete,
    onUpdate,
    type,
    speed,
    setSpeed,
    hasChanges,
    onStepBack,
    onStepForward,
    onPause,
    onPlay,
    isPaused,
    isRunning
}) {
    const editorRef = useRef(null);
    const monacoRef = useRef(null);
    const decorationRef = useRef([]);
    const [visibleLines, setVisibleLines] = useState([]);

    useEffect(() => {
        if (type === 'editor') {
            onCodeChange(code);
        }
    }, [code, onCodeChange]);

    const handleEditorChange = (value) => {
        if (type === 'editor') {
            onCodeChange(value);
        }
    };

    const handleEditorDidMount = (editor, monaco) => {
        editorRef.current = editor;
        monacoRef.current = monaco;
        updateVisibleLines();
        editorRef.current.onDidScrollChange(() => {
            updateVisibleLines();
        });
    };

    const updateVisibleLines = () => {
        if (editorRef.current) {
            const visibleRanges = editorRef.current.getVisibleRanges();
            const newVisibleLines = [];
            visibleRanges.forEach(range => {
                for (let i = range.startLineNumber; i <= range.endLineNumber; i++) {
                    newVisibleLines.push(i);
                }
            });
            setVisibleLines(newVisibleLines);
        }
    };

    useEffect(() => {
        if (editorRef.current && highlightedLine !== null && monacoRef.current) {
            decorationRef.current = editorRef.current.deltaDecorations(decorationRef.current, []);
            decorationRef.current = editorRef.current.deltaDecorations([], [
                {
                    range: new monacoRef.current.Range(highlightedLine, 1, highlightedLine, 1),
                    options: { isWholeLine: true, inlineClassName: 'bg-warning2' }
                }
            ]);
        } else if (editorRef.current && highlightedLine === null) {
            decorationRef.current = editorRef.current.deltaDecorations(decorationRef.current, []);
        }
    }, [highlightedLine, monacoRef.current]);

    return (
        <div className='border border-secondary bg-white rounded-3xl h-[100%] flex flex-col relative'>
            <CodeEditorToolbar
                onBack={onBack}
                onHighlight={onHighlight}
                onCount={onCount}
                onRun={onRun}
                onMix={onMix}
                onReset={onReset}
                onSave={onSave}
                onDelete={onDelete}
                speed={speed}
                setSpeed={setSpeed}
                type={type}
                hasChanges={hasChanges}
                code={code}
                onStepBack={onStepBack}
                onStepForward={onStepForward}
                onPause={onPause}
                onPlay={onPlay}
                isPaused={isPaused}
                isRunning={isRunning}
            />
            {type === 'editor' &&
                <FunctionIconPanel
                    onUpdate={onUpdate}
                    visualizationFunctions={visualizationFunctions}
                    visibleLines={visibleLines}
                    code={code}
                />
            }
            <div className='p-2 h-[100%]'>
                <Editor
                    height='100%'
                    defaultLanguage='javascript'
                    value={code}
                    onChange={type === 'editor' ? handleEditorChange : undefined}
                    theme='vs-light'
                    onMount={handleEditorDidMount}
                    options={{
                        readOnly: type === 'editor' ? false : true,
                        minimap: {
                            enabled: false
                        },
                    }}

                />
            </div>
        </div>
    );
}