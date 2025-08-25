import Button from '../../buttons/Button'
import Modal from '../Modal'

export default function DeleteVisualizationModal({ active, setActive, onDelete }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className="text-xl font-semibold">Удаление визуализации</h1>
            <span className="text-base">Вы уверены, что хотите удалить эту визуализацию?</span>
            <div className="flex justify-end mt-4">
                <Button onClick={onDelete} danger>
                    Удалить визуализацию
                </Button>
            </div>
        </Modal>
    )
}
