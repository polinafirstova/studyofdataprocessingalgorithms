export const generateArray = (arraySize) => {
    return Array.from({ length: arraySize }, () => Math.floor(Math.random() * 98) + 2);
};

export const executeCode = async (code, initialArray, visualizationFunctions) => {
    const functionNameMatch = code.match(/function\s+([a-zA-Z0-9_$]+)\s*\(/);
    const arrayNameMatch = code.match(/\(\s*([a-zA-Z0-9_$]+)\s*\)/);

    const extractedFunctionName = functionNameMatch?.[1];
    const extractedArrayName = arrayNameMatch?.[1];

    const name = extractedArrayName || 'data';
    let currentArray = [...initialArray];
    const lines = code.split('\n');
    const states = [];

    try {
        const globalScope = {
            [name]: currentArray,
            updateArray: (arr, lineNumber, firstElement, secondElement, sortedIndices, counter) => {
                states.push({
                    array: [...arr],
                    lineNumber: lineNumber,
                    firstElement: firstElement,
                    secondElement: secondElement,
                    sortedIndices: sortedIndices,
                    counter: counter
                });
            }
        };

        let codeWithPauses = `async ${lines[0]}`;
        let hasCounter = visualizationFunctions.some(func => func.type === 'counter');
        if (hasCounter) {
            codeWithPauses += '\nlet counter = 0;';
        }

        let hasSortedIndeces = visualizationFunctions.some(func => func.type === 'highlight' && func.options?.highlightType === 'sorted');
        if (hasSortedIndeces) {
            codeWithPauses += `\nlet sortedIndices = [];`;
        }

        const counterLines = visualizationFunctions
            .filter(func => func.type === 'counter')
            .map(func => func.line);

        const processedHighlights = visualizationFunctions
            .filter(func => func.type === 'highlight')
            .reduce((acc, func) => {
                const line = func.line;
                if (!acc[line]) {
                    acc[line] = [];
                }
                acc[line].push(func.options);
                return acc;
            }, {});

        for (let i = 1; i < lines.length; i++) {
            let firstElement = null;
            let secondElement = null;
            let sortedCode = "";

            if (processedHighlights[i + 1]) {
                processedHighlights[i + 1].forEach(options => {
                    if (options.highlightType === 'compared') {
                        if (options.firstElement && options.firstElement.trim().length > 0) {
                            const trimmedFirstElement = options.firstElement.trim();
                            firstElement = trimmedFirstElement.length === 1 ? trimmedFirstElement : `\${${trimmedFirstElement}}`;
                        }
                        if (options.secondElement && options.secondElement.trim().length > 0) {
                            const trimmedSecondElement = options.secondElement.trim();
                            secondElement = trimmedSecondElement.length === 1 ? trimmedSecondElement : `\`\${${trimmedSecondElement}}\``;
                        }
                    } else if (options.highlightType === 'sorted') {
                        sortedCode = `
                            sortedIndices = [];
                            for (let index = 0; index < ${name}.length; index++) {
                                if (${options.sortedCondition}) {
                                    sortedIndices.push(index);
                                }
                            }
                        `;
                    }
                });
            }

            codeWithPauses += `
            ${sortedCode}
            updateArray([...${name}], ${i + 1}, ${firstElement}, ${secondElement} ${hasSortedIndeces ? ', sortedIndices' : ''} ${hasCounter ? ', counter' : ''});
            ${counterLines.includes(i + 1) ? 'counter++;' : ''}
            ${lines[i]}
            `;
        }

        console.log(codeWithPauses);
        const sortFunction = new Function(...Object.keys(globalScope), `
            return (async function() {
                ${codeWithPauses}
                return ${extractedFunctionName}(${name}.slice())
            })()
        `);

        const result = await sortFunction(...Object.values(globalScope));

        if (Array.isArray(result)) {
            return { states: states, errorMessage: null };
        } else {
            console.error("The sort function did not return an array:", result);
            return { states: [], errorMessage: "The sort function did not return an array" };
        }
    } catch (error) {
        console.error("Error executing code:", error);
        return { states: states, errorMessage: error.message };
    }
}