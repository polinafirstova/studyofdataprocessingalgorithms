import { useState } from 'react';
import TestConfigTopicForm from '../../forms/TestConfigTopicForm';
import Modal from '../Modal';

export default function TestConfigTopicModal({ active, setActive, topic, onSave }) {
    const [confirmDeleteActive, setConfirmDeleteActive] = useState(false);

    return (
        <Modal active={active} setActive={setActive}>
            <h1 className='text-xl font-semibold text-center w-[50vw]'>Настройка теста по теме «{topic.title}»</h1>
            <p className="">
                Укажите минимальное и максимальное количество вопросов каждого типа
            </p>
            <TestConfigTopicForm
                topic={topic}
                active={active}
                setActive={setActive}
                confirmDeleteActive={confirmDeleteActive}
                setConfirmDeleteActive={setConfirmDeleteActive}
                onSave={onSave}
            />
        </Modal>
    );
}