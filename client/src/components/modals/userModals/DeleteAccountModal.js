import React from 'react'
import Button from '../../buttons/Button'
import Modal from '../Modal'

export default function DeleteAccountModal({ active, setActive, onSave }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className="text-xl font-semibold">Удаление аккаунта</h1>
            <span className="text-base">Вы уверены, что хотите удалить свой аккаунт?</span>
            <Button onClick={onSave}>
                Удалить аккаунт
            </Button>
        </Modal>
    )
}
