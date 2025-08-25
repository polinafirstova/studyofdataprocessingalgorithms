import Editor from '@monaco-editor/react';
import { useEffect, useRef, useState } from 'react';

export default function CodeField({ label, onChange, value, message }) {
    const editorRef = useRef(null);
    const monacoRef = useRef(null);
    const [editorHeight, setEditorHeight] = useState('20px');
    const [scrollable, setScrollable] = useState(false);

    useEffect(() => {
        if (onChange) {
            setEditorHeight('20px');
            setScrollable(false);
        } else {
            const lines = value ? value.split('\n') : [];
            const lineCount = lines.length;

            if (lineCount < 2) {
                setEditorHeight('20px');
                setScrollable(false);
            } else {
                let calculatedHeight = lineCount * 20;
                if (calculatedHeight > 100) {
                    calculatedHeight = 100;
                    setScrollable(true);
                } else {
                    setScrollable(false);
                }
                setEditorHeight(`${calculatedHeight > 100 ? 100 : calculatedHeight}px`);
            }
        }
    }, [value, onChange]);

    const handleEditorChange = (newValue) => {
        const lines = newValue.split('\n');
        const firstLine = lines[0];
        onChange(firstLine);
    };

    const handleEditorDidMount = (editor, monaco) => {
        editorRef.current = editor;
        monacoRef.current = monaco;

        if (onChange) {
            editor.addCommand([monacoRef.current.KeyCode.Enter], () => {
                return null;
            });
        }
    };

    return (
        <div className='flex flex-col gap-3 w-[100%]'>
            <span className='text-base'>{label}:</span>
            <div className={`border border-black rounded-3xl p-2 ${message !== '' && 'outline-error'}`}>
                <Editor
                    height={editorHeight}
                    width='100%'
                    defaultLanguage='javascript'
                    value={value}
                    onChange={onChange ? handleEditorChange : undefined}
                    onMount={handleEditorDidMount}
                    options={{
                        readOnly: onChange ? false : true,
                        minimap: { enabled: false },
                        lineNumbers: 'off',
                        glyphMargin: false,
                        folding: false,
                        lineDecorationsWidth: 0,
                        overviewRulerLanes: 0,
                        scrollbar: {
                            vertical: onChange ? 'hidden' : (scrollable ? 'auto' : 'hidden'),
                            horizontal: 'hidden',
                            handleMouseWheel: onChange ? false : (scrollable ? true : false),
                        },
                        padding: {
                            top: 0,
                            bottom: 0,
                            left: 0,
                            right: 0,
                        },
                        wordWrap: 'off',
                    }}
                />
            </div>
            {message && <label style={{ color: '#FF4B36' }}>{message}</label>}
        </div>
    );
}