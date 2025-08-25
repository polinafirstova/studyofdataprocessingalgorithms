import React, { useEffect, useState } from 'react';
import { useStore } from '../../contexts/StoreContext';
import Button from '../buttons/Button';
import DeleteTestConfigModal from '../modals/questionModals/DeleteTestConfigModal';
import TopicIncludeSelect from '../selects/TopicIncludeSelect';
import NumberField from './fields/NumberField';
import QuestionTypeConfigField from './fields/QuestionTypeConfigField';

export default function TestConfigCourseForm({ course, confirmDeleteActive, setConfirmDeleteActive, onSave, onDelete }) {
    const { testConfigCourseStore, topicStore, questionStore } = useStore();
    const [totalCount, setTotalCount] = useState(0);
    const [singleChoiceMin, setSingleChoiceMin] = useState(0);
    const [singleChoiceMax, setSingleChoiceMax] = useState(0);
    const [multipleChoiceMin, setMultipleChoiceMin] = useState(0);
    const [multipleChoiceMax, setMultipleChoiceMax] = useState(0);
    const [openEndedMin, setOpenEndedMin] = useState(0);
    const [openEndedMax, setOpenEndedMax] = useState(0);
    const [topicInclusions, setTopicInclusions] = useState([]);
    const [topics, setTopics] = useState([]);
    const [topicsWithInclusions, setTopicsWithInclusions] = useState([]);
    const [questionCounts, setQuestionCounts] = useState({});
    const [totalQuestionCounts, setTotalQuestionCounts] = useState({
        total: 0,
        'single-choice': 0,
        'multiple-choice': 0,
        'open-ended': 0,
    });

    const [totalCountError, setTotalCountError] = useState('');
    const [singleChoiceError, setSingleChoiceError] = useState('');
    const [multipleChoiceError, setMultipleChoiceError] = useState('');
    const [openEndedError, setOpenEndedError] = useState('');
    const [formError, setFormError] = useState('');

    useEffect(() => {
        const fetchConfig = async () => {
            if (course) {
                await testConfigCourseStore.getTestConfigCourse(course._id);
                if (testConfigCourseStore.testConfigCourse) {
                    setTotalCount(testConfigCourseStore.testConfigCourse.totalQuestions || 0);
                    setSingleChoiceMin(testConfigCourseStore.testConfigCourse.questionTypeDistribution?.['single-choice']?.min || 0);
                    setSingleChoiceMax(testConfigCourseStore.testConfigCourse.questionTypeDistribution?.['single-choice']?.max || 0);
                    setMultipleChoiceMin(testConfigCourseStore.testConfigCourse.questionTypeDistribution?.['multiple-choice']?.min || 0);
                    setMultipleChoiceMax(testConfigCourseStore.testConfigCourse.questionTypeDistribution?.['multiple-choice']?.max || 0);
                    setOpenEndedMin(testConfigCourseStore.testConfigCourse.questionTypeDistribution?.['open-ended']?.min || 0);
                    setOpenEndedMax(testConfigCourseStore.testConfigCourse.questionTypeDistribution?.['open-ended']?.max || 0);
                    setTopicInclusions(testConfigCourseStore.testConfigCourse.topicInclusions || []);
                }
            }
        };

        const fetchTopicsAndCounts = async () => {
            if (course) {
                const topicsData = await topicStore.getTopicsForCourse(course._id);
                setTopics(topicsData);

                let total = 0;
                let singleChoice = 0;
                let multipleChoice = 0;
                let openEnded = 0;

                const counts = {};
                for (const topic of topicsData) {
                    const questions = await questionStore.getQuestionsForTopic(topic._id);
                    counts[topic._id] = {
                        total: questions.length,
                        'single-choice': questions.filter(q => q.questionType === 'single-choice').length,
                        'multiple-choice': questions.filter(q => q.questionType === 'multiple-choice').length,
                        'open-ended': questions.filter(q => q.questionType === 'open-ended').length,
                    };

                    total += counts[topic._id].total;
                    singleChoice += counts[topic._id]['single-choice'];
                    multipleChoice += counts[topic._id]['multiple-choice'];
                    openEnded += counts[topic._id]['open-ended'];
                }
                setQuestionCounts(counts);
                setTotalQuestionCounts({ total, 'single-choice': singleChoice, 'multiple-choice': multipleChoice, 'open-ended': openEnded });
            }
        };

        fetchConfig();
        fetchTopicsAndCounts();
    }, [course, testConfigCourseStore, topicStore, questionStore]);

    useEffect(() => {
        const mergeTopicsAndInclusions = () => {
            if (topics && topics.length > 0) {
                const newTopicsWithInclusions = topics.map(topic => {
                    const inclusion = topicInclusions.find(ti => ti.topicID === topic._id)?.include || false;
                    return { ...topic, include: inclusion };
                });
                setTopicsWithInclusions(newTopicsWithInclusions);
            }
        };
        mergeTopicsAndInclusions();
    }, [topics, topicInclusions]);

    useEffect(() => {
        adjustTotalCount();
    }, [singleChoiceMin, singleChoiceMax, multipleChoiceMin, multipleChoiceMax, openEndedMin, openEndedMax]);

    const adjustTotalCount = () => {
        const minSum = singleChoiceMin + multipleChoiceMin + openEndedMin;
        const maxSum = singleChoiceMax + multipleChoiceMax + openEndedMax;
        setTotalCount(Math.min(maxSum, Math.max(minSum, totalCount)));
    };

    const handleSave = async (e) => {
        e.preventDefault();

        setTotalCountError('');
        setSingleChoiceError('');
        setMultipleChoiceError('');
        setOpenEndedError('');
        setFormError('');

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

        if (singleChoiceMax > totalQuestionCounts['single-choice']) {
            setSingleChoiceError(`Максимальное количество вопросов превышает доступное количество (${totalQuestionCounts['single-choice']})`);
            isValid = false;
        }

        if (multipleChoiceMax > totalQuestionCounts['multiple-choice']) {
            setMultipleChoiceError(`Максимальное количество вопросов превышает доступное количество (${totalQuestionCounts['multiple-choice']})`);
            isValid = false;
        }

        if (openEndedMax > totalQuestionCounts['open-ended']) {
            setOpenEndedError(`Максимальное количество вопросов превышает доступное количество (${totalQuestionCounts['open-ended']})`);
            isValid = false;
        }
        if (singleChoiceMin > totalQuestionCounts['single-choice']) {
            setSingleChoiceError(`Минимальное количество вопросов превышает доступное количество (${totalQuestionCounts['single-choice']})`);
            isValid = false;
        }

        if (multipleChoiceMin > totalQuestionCounts['multiple-choice']) {
            setMultipleChoiceError(`Минимальное количество вопросов превышает доступное количество (${totalQuestionCounts['multiple-choice']})`);
            isValid = false;
        }

        if (openEndedMin > totalQuestionCounts['open-ended']) {
            setOpenEndedError(`Минимальное количество вопросов превышает доступное количество (${totalQuestionCounts['open-ended']})`);
            isValid = false;
        }

        if (isValid) {
            const newTopicInclusions = topicsWithInclusions.map(topic => ({
                topicID: topic._id,
                include: topic.include
            }))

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
                topicInclusions: newTopicInclusions
            };

            onSave(newConfig)
        }
    };

    const handleIncludeChange = (topicID, newInclude) => {
        const updatedTopicsWithInclusions = topicsWithInclusions.map(topic =>
            topic._id === topicID ? { ...topic, include: newInclude } : topic
        );
        setTopicsWithInclusions(updatedTopicsWithInclusions);
        setTopicInclusions(updatedTopicsWithInclusions.map(topic => ({ topicID: topic._id, include: topic.include })));
    };

    return (
        <>
            <div className="flex justify-between">
                <span>Всего вопросов: {totalQuestionCounts.total}</span>
                <span>Один ответ: {totalQuestionCounts['single-choice'] || 0}</span>
                <span>Несколько ответов: {totalQuestionCounts['multiple-choice'] || 0}</span>
                <span>Развернутый ответ: {totalQuestionCounts['open-ended'] || 0}</span>
            </div>
            <div className="flex flex-col gap-4">
                <NumberField
                    label="Всего вопросов"
                    value={totalCount}
                    setValue={setTotalCount}
                    max={30}
                    className="w-full"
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
                />
                <QuestionTypeConfigField
                    label="Несколько ответов"
                    min={multipleChoiceMin}
                    max={multipleChoiceMax}
                    setMin={setMultipleChoiceMin}
                    setMax={setMultipleChoiceMax}
                    setError={setMultipleChoiceError}
                    error={multipleChoiceError}
                />
                <QuestionTypeConfigField
                    label="Развернутый ответ"
                    min={openEndedMin}
                    max={openEndedMax}
                    setMin={setOpenEndedMin}
                    setMax={setOpenEndedMax}
                    setError={setOpenEndedError}
                    error={openEndedError}
                />
                <div className="flex flex-col gap-4">
                    <span>Темы и их приоритет:</span>
                    {topicsWithInclusions.map(topic => (
                        <div key={topic._id} className='flex flex-row justify-between'>
                            <span>{topic.title}</span>
                            {questionCounts[topic._id]?.total > 0 ? (
                                <TopicIncludeSelect
                                    include={topic.include}
                                    setInclude={(newInclude) => handleIncludeChange(topic._id, newInclude)}
                                />
                            ) : (
                                <span className="text-red-500 ml-2">(Нет вопросов для этой темы)</span>
                            )}
                        </div>
                    ))}
                </div>
                {formError && <label style={{ color: '#c60021' }}>{formError}</label>}
                <div className='flex gap-4 self-center'>
                    {testConfigCourseStore.testConfigCourse && (
                        <Button onClick={() => { setConfirmDeleteActive(true) }}>Удалить</Button>
                    )}
                    <Button onClick={handleSave}>Сохранить</Button>
                </div>
                <DeleteTestConfigModal
                    active={confirmDeleteActive}
                    setActive={setConfirmDeleteActive}
                    onDelete={onDelete}
                />
            </div>
        </>
    )
}