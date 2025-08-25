import { useState } from 'react';
import Button from '../../buttons/Button';
import NumberField from '../../forms/fields/NumberField';
import Modal from '../Modal';

export default function GenerateQuestionModal({ active, setActive, onSave }) {
    const [singleChoiceCount, setSingleChoiceCount] = useState(0);
    const [multipleChoiceCount, setMultipleChoiceCount] = useState(0);
    const [openEndedCount, setOpenEndedCount] = useState(0);
    const [errorMessage, setErrorMessage] = useState('');

    const handleGenerate = () => {
        if (singleChoiceCount === 0 && multipleChoiceCount === 0 && openEndedCount === 0) {
            setErrorMessage('Необходимо указать хотя бы один вопрос для генерации.');
            return;
        }

        onSave(singleChoiceCount, multipleChoiceCount, openEndedCount);
        setErrorMessage('')
    };

    return (
        <Modal active={active} setActive={setActive}>
            <h1 className='text-xl font-semibold'>Генерация вопросов</h1>
            <p className="w-[50vw]">
                Укажите количество вопросов каждого типа, которые вы хотите сгенерировать.
            </p>
            <div className="flex flex-col gap-4">
                <NumberField
                    label="Один ответ"
                    value={singleChoiceCount}
                    setValue={setSingleChoiceCount}
                    className="w-[50vw]"
                />
                <NumberField
                    label="Несколько ответов"
                    value={multipleChoiceCount}
                    setValue={setMultipleChoiceCount}
                    className="w-[50vw]"
                />
                <NumberField
                    label="Развернутый ответ"
                    value={openEndedCount}
                    setValue={setOpenEndedCount}
                    className="w-[50vw]"
                />
            </div>
            {errorMessage && (
                <label style={{ color: '#FF4B36' }}>{errorMessage}</label>
            )}
            <Button onClick={handleGenerate}>Сгенерировать</Button>
        </Modal>
    );
}