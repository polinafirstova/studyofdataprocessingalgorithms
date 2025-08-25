import React from 'react'
import Modal from '../Modal';
import Button from '../../buttons/Button';

export default function DeleteTopicModal({ active, setActive, onDelete }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className="text-xl font-semibold">Удаление темы</h1>
            <span className="text-base">Вы уверены, что хотите удалить эту тему?</span>
            <div className="flex justify-end mt-4">
                <Button onClick={onDelete} danger>
                    Удалить тему
                </Button>
            </div>
        </Modal>
    )
}
