import React from 'react';
import Modal from '../Modal';
import TopicForm from '../../forms/TopicForm';

export default function CreateTopicModal({ active, setActive, onCreate, topic }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h3 className="text-lg font-medium">Добавление темы</h3>
            <TopicForm topic={topic} onSave={onCreate} setActive={setActive} buttonTitle={'Добавить тему'} />
        </Modal>
    );
}