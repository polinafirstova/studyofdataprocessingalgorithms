import React from 'react'
import Modal from '../Modal';
import Button from '../../buttons/Button';

export default function DeleteOptionModal({ active, setActive, question, setQuestion, optionToDeleteIndex, setOptionToDeleteIndex }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className='text-xl font-semibold'>Подтверждение удаления</h1>
            <p>Вы уверены, что хотите удалить этот вариант ответа?</p>
            {optionToDeleteIndex !== null && (
                <p className=''>
                    «{question.options[optionToDeleteIndex]?.text}»
                </p>
            )}
            <Button
                onClick={() => {
                    if (optionToDeleteIndex !== null) {
                        setQuestion((prev) => {
                            const newOptions = [...prev.options]
                            newOptions.splice(optionToDeleteIndex, 1)
                            return { ...prev, options: newOptions }
                        });
                        setOptionToDeleteIndex(null)
                    }
                    setActive(false)
                }}
            >
                Удалить
            </Button>
        </Modal>
    )
}
