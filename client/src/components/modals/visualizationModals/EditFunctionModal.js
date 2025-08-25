import VisualizationCounterForm from '../../forms/VisualizationCounterForm';
import VisualizationHighlightForm from '../../forms/VisualizationHighlightForm';
import Modal from '../Modal';

export default function EditFunctionModal({ active, setActive, code, functionData, onUpdate }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className='text-xl font-semibold'>Редактирование функции</h1>
            {functionData?.type === 'highlight' ?
                <VisualizationHighlightForm
                    code={code}
                    onSave={(startLine, endLine, color, highlightType, options) => {
                        const options_ = { color, highlightType, ...options };

                        const isUpdate = onUpdate(startLine, endLine, 'highlight', options_, highlightType);
                        if (isUpdate) {
                            setActive(false);
                        }
                    }}
                    onDelete={(startLine, endLine, highlightType) => {
                        const isUpdate = onUpdate(startLine, endLine, 'highlight', null, highlightType);
                        if (isUpdate) {
                            setActive(false);
                        }
                    }}
                    buttonTitle={'Редактировать'}
                    functionData={functionData}
                    setActive={setActive}
                /> :
                (functionData?.type === 'counter' &&
                    <VisualizationCounterForm
                        code={code}
                        onSave={(lineNumber) => {
                            const isUpdate = onUpdate(lineNumber, lineNumber, 'counter', {});
                            if (isUpdate) {
                                setActive(false);
                            }
                        }}
                        onDelete={(lineNumber) => {
                            const isUpdate = onUpdate(lineNumber, lineNumber, 'counter', null)
                            if (isUpdate) {
                                setActive(false);
                            }
                        }}
                        buttonTitle={'Редактировать'}
                        functionData={functionData}
                        setActive={setActive}
                    />
                )
            }
        </Modal>
    )
}