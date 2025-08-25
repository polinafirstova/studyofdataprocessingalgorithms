import React from 'react'
import Modal from '../Modal';
import Button from '../../buttons/Button';

export default function DeleteTestConfigModal({ active, setActive, onDelete }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h2 className="text-lg font-semibold">Подтверждение удаления</h2>
            <p>Вы уверены, что хотите удалить эту конфигурацию теста?</p>
            <div className="flex justify-end gap-4 mt-4">
                <Button onClick={onDelete}>Удалить</Button>
            </div>
        </Modal>
    )
}
