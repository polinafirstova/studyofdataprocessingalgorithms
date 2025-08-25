import VisualizationHighlightForm from '../../forms/VisualizationHighlightForm'
import Modal from '../Modal'

export default function HighlightModal({ active, setActive, code, onHighlight }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className="text-xl font-semibold">Добавление подсветки к элементам</h1>
            <VisualizationHighlightForm
                code={code}
                onSave={onHighlight}
                buttonTitle={'Добавить подсветку'}
                setActive={setActive}
            />
        </Modal>
    )
}
