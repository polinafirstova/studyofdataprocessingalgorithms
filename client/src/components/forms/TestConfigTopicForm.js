import { useEffect, useState } from 'react';
import { useStore } from '../../contexts/StoreContext';
import Button from '../buttons/Button';
import DeleteTestConfigModal from '../modals/questionModals/DeleteTestConfigModal';
import NumberField from './fields/NumberField';
import QuestionTypeConfigField from './fields/QuestionTypeConfigField';

export default function TestConfigTopicForm({ topic, active, setActive, confirmDeleteActive, setConfirmDeleteActive, onSave }) {
    const { testConfigTopicStore } = useStore();

    const [totalCount, setTotalCount] = useState(0);
    const [singleChoiceMin, setSingleChoiceMin] = useState(0);
    const [singleChoiceMax, setSingleChoiceMax] = useState(0);
    const [multipleChoiceMin, setMultipleChoiceMin] = useState(0);
    const [multipleChoiceMax, setMultipleChoiceMax] = useState(0);
    const [openEndedMin, setOpenEndedMin] = useState(0);
    const [openEndedMax, setOpenEndedMax] = useState(0);
    const [totalCountError, setTotalCountError] = useState('');
    const [singleChoiceError, setSingleChoiceError] = useState('');
    const [multipleChoiceError, setMultipleChoiceError] = useState('');
    const [openEndedError, setOpenEndedError] = useState('');
    const [formError, setFormError] = useState('');

    useEffect(() => {
        if (topic && testConfigTopicStore.testConfigTopic) {
            setTotalCount(testConfigTopicStore.testConfigTopic.totalQuestions || 0);
            setSingleChoiceMin(testConfigTopicStore.testConfigTopic.questionTypeDistribution?.['single-choice']?.min || 0);
            setSingleChoiceMax(testConfigTopicStore.testConfigTopic.questionTypeDistribution?.['single-choice']?.max || 0);
            setMultipleChoiceMin(testConfigTopicStore.testConfigTopic.questionTypeDistribution?.['multiple-choice']?.min || 0);
            setMultipleChoiceMax(testConfigTopicStore.testConfigTopic.questionTypeDistribution?.['multiple-choice']?.max || 0);
            setOpenEndedMin(testConfigTopicStore.testConfigTopic.questionTypeDistribution?.['open-ended']?.min || 0);
            setOpenEndedMax(testConfigTopicStore.testConfigTopic.questionTypeDistribution?.['open-ended']?.max || 0);
        } else {
            setTotalCount(0);
            setSingleChoiceMin(0);
            setSingleChoiceMax(0);
            setMultipleChoiceMin(0);
            setMultipleChoiceMax(0);
            setOpenEndedMin(0);
            setOpenEndedMax(0);
        }
    }, [active, topic, testConfigTopicStore.testConfigTopic]);

    useEffect(() => {
        adjustTotalCount();
    }, [singleChoiceMin, singleChoiceMax, multipleChoiceMin, multipleChoiceMax, openEndedMin, openEndedMax]);

    const adjustTotalCount = () => {
        const minSum = singleChoiceMin + multipleChoiceMin + openEndedMin;
        const maxSum = singleChoiceMax + multipleChoiceMax + openEndedMax;
        setTotalCount(Math.min(maxSum, Math.max(minSum, totalCount)));
    };

    const checker = () => {
        let isValid = true;

        if (singleChoiceMin > singleChoiceMax) {
            setSingleChoiceError('Минимум не может быть больше максимума');
            isValid = false;
        }
        if (multipleChoiceMin > multipleChoiceMax) {
            setMultipleChoiceError('Минимум не может быть больше максимума');
            isValid = false;
        }
        if (openEndedMin > openEndedMax) {
            setOpenEndedError('Минимум не может быть больше максимума');
            isValid = false;
        }

        return isValid
    }

    const handleSave = async () => {
        setTotalCountError('');
        setSingleChoiceError('');
        setMultipleChoiceError('');
        setOpenEndedError('');
        setFormError('');

        const isValid = checker()

        if (isValid) {
            const newConfig = {
                totalQuestions: totalCount,
                questionTypeDistribution: {
                    "single-choice": {
                        min: singleChoiceMin,
                        max: singleChoiceMax,
                    },
                    "multiple-choice": {
                        min: multipleChoiceMin,
                        max: multipleChoiceMax,
                    },
                    "open-ended": {
                        min: openEndedMin,
                        max: openEndedMax,
                    },
                },
            };

            onSave(newConfig)
        }
    };

    const handleDelete = async () => {
        try {
            await testConfigTopicStore.deleteTestConfigTopic(topic._id, testConfigTopicStore.testConfigTopic._id);
            setActive(false);
        } catch (e) {
            console.error("Ошибка при удалении конфигурации:", e);
            setFormError("Произошла ошибка при удалении конфигурации");
        } finally {
            setConfirmDeleteActive(false);
        }
    };

    return (
        <>
            <div className="flex flex-col gap-4 w-[50vw]">
                <NumberField
                    label="Всего вопросов"
                    value={totalCount}
                    setValue={setTotalCount}
                    max={30}
                    className="w-[50vw]"
                />
                {totalCountError && <label style={{ color: '#c60021' }}>{totalCountError}</label>}
                <QuestionTypeConfigField
                    label="Один ответ"
                    min={singleChoiceMin}
                    max={singleChoiceMax}
                    setMin={setSingleChoiceMin}
                    setMax={setSingleChoiceMax}
                    setError={setSingleChoiceError}
                    error={singleChoiceError}
                    className='w-[50vw]'
                />
                <QuestionTypeConfigField
                    label="Несколько ответов"
                    min={multipleChoiceMin}
                    max={multipleChoiceMax}
                    setMin={setMultipleChoiceMin}
                    setMax={setMultipleChoiceMax}
                    setError={setMultipleChoiceError}
                    error={multipleChoiceError}
                    className='w-[50vw]'
                />
                <QuestionTypeConfigField
                    label="Развернутый ответ"
                    min={openEndedMin}
                    max={openEndedMax}
                    setMin={setOpenEndedMin}
                    setMax={setOpenEndedMax}
                    setError={setOpenEndedError}
                    error={openEndedError}
                    className='w-[50vw]'
                />
            </div>
            {formError && <label style={{ color: '#c60021' }}>{formError}</label>}
            <div className='flex gap-4'>
                {testConfigTopicStore.testConfigTopic && (
                    <Button onClick={() => { setConfirmDeleteActive(true) }}>Удалить</Button>
                )}
                <Button onClick={handleSave}>Сохранить</Button>
            </div>
            <DeleteTestConfigModal
                active={confirmDeleteActive}
                setActive={setConfirmDeleteActive}
                onDelete={handleDelete}
            />
        </>
    )
}
