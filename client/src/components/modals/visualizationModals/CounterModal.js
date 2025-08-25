import VisualizationCounterForm from '../../forms/VisualizationCounterForm';
import Modal from '../Modal';

export default function CounterModal({ active, setActive, code, onCount }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className="text-xl font-semibold">Добавление счетчика итераций</h1>
            <VisualizationCounterForm
                code={code}
                onSave={onCount}
                buttonTitle={'Добавить счетчик'}
                setActive={setActive}
            />
        </Modal>
    )
}
