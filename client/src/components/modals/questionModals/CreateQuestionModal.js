import React from 'react'
import Modal from '../Modal';
import QuestionForm from '../../forms/QuestionForm';

export default function CreateQuestionModal({ active, setActive, onCreate, question }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className='text-xl font-semibold'>Создание вопроса</h1>
            <QuestionForm
                question={question}
                setActive={setActive}
                onSave={onCreate}
                buttonTitle={'Создать вопрос'}
            />
        </Modal >
    )
}
