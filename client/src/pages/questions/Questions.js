import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import QuestionList from '../../components/lists/QuestionList'
import CreateQuestionModal from '../../components/modals/questionModals/CreateQuestionModal'
import GenerateQuestionModal from '../../components/modals/questionModals/GenerateQuestionModal'
import TestConfigTopicModal from '../../components/modals/questionModals/TestConfigTopicModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function Questions() {
    const { courseID, topicID } = useParams()
    const navigate = useNavigate();
    const { topicStore, userStore, questionStore, testConfigTopicStore, testTopicStore } = useStore()

    const [topic, setTopic] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [modalCreateActive, setModalCreateActive] = useState(false);
    const [modalGenerateActive, setModalGenerateActive] = useState(false);
    const [modalTestConfigActive, setModalTestConfigActive] = useState(false);

    const questionTypes = [
        { value: 'single-choice', label: 'Один ответ' },
        { value: 'multiple-choice', label: 'Несколько ответов' },
        { value: 'open-ended', label: 'Развернутый ответ' },
    ];

    async function fetchTopicAndQuestions() {
        try {
            const topicData = await topicStore.getTopicByID(topicID);
            setTopic(topicData);

            const questionsData = await questionStore.getQuestionsForTopic(topicID);
            setQuestions(questionsData || []);
        } catch (error) {
            console.error('Ошибка при загрузке данных:', error);
        }
    }

    async function fetchTestConfig() {
        try {
            await testConfigTopicStore.getTestConfigTopic(topicID);
        } catch (e) {
            console.error('Ошибка при получении TestConfig:', e);
        }
    }

    useEffect(() => {
        if (topicID) {
            fetchTopicAndQuestions();
            fetchTestConfig();
        }
    }, [topicID, topicStore, testConfigTopicStore, questionStore]);

    const handleCreateQuestion = async (newQuestion) => {
        try {
            const isCreate = await questionStore.createQuestion(topicID, newQuestion);
            if (isCreate) {
                await fetchTopicAndQuestions();
                setModalCreateActive(false);
            }
        } catch (e) {
            console.log(e);
        }
    };

    const handleGenerateQuestions = async (singleChoiceCount, multipleChoiceCount, openEndedCount) => {
        try {
            const isGenerate = await questionStore.generateQuestionsForTopic(
                topicID,
                singleChoiceCount,
                multipleChoiceCount,
                openEndedCount
            );
            if (isGenerate) {
                await fetchTopicAndQuestions();
                setModalGenerateActive(false);
            }
        } catch (error) {
            console.error('Ошибка при генерации вопросов:', error);
        }
    };

    const handleCreateOrUpdateTestConfig = async (newConfig) => {
        try {
            if (testConfigTopicStore.testConfigTopic) {
                await testConfigTopicStore.updateTestConfigTopic(topic._id, testConfigTopicStore.testConfigTopic._id, newConfig);
            } else {
                await testConfigTopicStore.createTestConfigTopic(topic._id, newConfig);
            }
            await fetchTopicAndQuestions();
            setModalTestConfigActive(false);
        } catch (e) {
            console.error(e);
        }
    };

    if (!userStore.isAuth && (!userStore.isAdmin || !userStore.isTeacher)) {
        return <Navigate to={`/courses/${courseID}/topics/${topicID}`} />;
    }

    if (!topic) {
        return <p>Тема не найдена</p>;
    }

    return (
        <div className="flex flex-col gap-8">
            <h1 className="self-center text-3xl font-semibold">Вопросы для темы «{topic.title}»</h1>
            <ControlPanel
                back={{ tooltipText: "Вернуться к теме", onClick: () => navigate(`/courses/${courseID}/topics/${topicID}`) }}
                add={{ tooltipText: 'Добавить вопрос', onClick: () => setModalCreateActive(true) }}
                settings={{
                    tooltipText: testConfigTopicStore.testConfigTopic ?
                        'Настроить конфигурацию теста' : 'Создать конфигурацию теста',
                    onClick: () => setModalTestConfigActive(true)
                }}
                question={{ tooltipText: 'Сгенерировать вопросы', onClick: () => setModalGenerateActive(true) }}
            />
            {!testConfigTopicStore.testConfigTopic && (
                <p className='text-error'>Тест для этой темы не настроен</p>
            )}
            <CreateQuestionModal
                active={modalCreateActive}
                setActive={setModalCreateActive}
                questionTypes={questionTypes}
                onCreate={handleCreateQuestion}
            />
            <GenerateQuestionModal
                active={modalGenerateActive}
                setActive={setModalGenerateActive}
                onSave={handleGenerateQuestions}
            />
            <TestConfigTopicModal
                active={modalTestConfigActive}
                setActive={setModalTestConfigActive}
                topic={topic}
                onSave={handleCreateOrUpdateTestConfig}
            />
            <QuestionList
                questions={questions}
                questionTypeCounts={topicStore.questionTypeCounts}
            />
        </div>
    );
}