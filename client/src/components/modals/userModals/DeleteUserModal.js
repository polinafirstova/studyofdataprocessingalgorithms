import React from 'react'
import Button from '../../buttons/Button'
import Modal from '../Modal'

export default function DeleteUserModal({ active, setActive, onSave }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className="text-xl font-semibold">Удаление пользователя</h1>
            <span className="text-base">Вы уверены, что хотите удалить этого пользователя?</span>
            <div className="flex justify-end mt-4">
                <Button
                    onClick={onSave}
                    danger
                >
                    Удалить пользователя
                </Button>
            </div>
        </Modal>
    )
}
