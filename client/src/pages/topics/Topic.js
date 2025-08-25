import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import DeleteTopicModal from '../../components/modals/topicModals/DeleteTopicModal';
import TopicNavigation from '../../components/navigations/TopicNavigation';
import ControlPanel from '../../components/ui/ControlPanel';
import Visualization from '../../components/visualization/Visualization';
import { useStore } from '../../contexts/StoreContext';

export default function Topic() {
    const { courseID, topicID } = useParams();
    const rootStore = useStore();
    const navigate = useNavigate();

    const [topic, setTopic] = useState(null);
    const [modalActive, setModalActive] = useState(false);
    const [topicQuestions, setTopicQuestions] = useState([]);
    const [testConfig, setTestConfig] = useState(null);
    const [topicProgress, setTopicProgress] = useState(null);
    const [nextTopicAvailable, setNextTopicAvailable] = useState(false);
    const [isLastTopic, setIsLastTopic] = useState(false);
    const [courseTestConfig, setCourseTestConfig] = useState(null);
    const [courseProgress, setCourseProgress] = useState(null);
    const [visualization, setVisualization] = useState(null);

    const isTeacherOrAdmin = rootStore.userStore.isTeacher || rootStore.userStore.isAdmin;

    async function fetchTopic() {
        try {
            const response = await rootStore.topicStore.getTopicByID(topicID);
            setTopic(response);
            setTopicQuestions(response.questions || []);
            setVisualization(null)
        } catch (error) {
            console.error('Ошибка при загрузке темы:', error);
        }
    }

    useEffect(() => {
        if (!topic) {
            fetchTopic();
        }

        if (topic && topicID !== topic._id) {
            console.log(topicID !== topic._id)
            fetchTopic();
        }
    }, [topicID, rootStore.topicStore, topic]);

    useEffect(() => {
        async function fetchTestConfig() {
            const config = await rootStore.testConfigTopicStore.getTestConfigTopic(topicID);
            setTestConfig(config);
        }

        async function fetchTopicProgress() {
            if (rootStore.userStore.isAuth && !isTeacherOrAdmin) {
                const progress = await rootStore.progressStore.getTopicProgress(topicID);
                setTopicProgress(progress);
            }
        }

        if (topicID && (!topicProgress || !testConfig)) {
            fetchTestConfig();
            fetchTopicProgress();
        }
    }, [topicID, rootStore.testConfigTopicStore, rootStore.progressStore, rootStore.userStore.isAuth, isTeacherOrAdmin]);

    useEffect(() => {
        async function fetchVisualization(visualizationID) {
            const data = await rootStore.visualizationStore.getVisualizationByID(visualizationID);
            setVisualization(data);
            console.log(data)
        }

        if (topicID && topic?.visualizationID && !visualization) {
            fetchVisualization(topic.visualizationID);
        }
    }, [topicID, topic, topic?.visualizationID]);

    useEffect(() => {
        if (testConfig && !isTeacherOrAdmin) {
            setNextTopicAvailable(topicProgress && topicProgress.isCompleted);
        } else {
            setNextTopicAvailable(true);
        }
    }, [testConfig, topicProgress, isTeacherOrAdmin]);

    useEffect(() => {
        async function fetchCourseTestConfig() {
            const config = await rootStore.testConfigCourseStore.getTestConfigCourse(courseID);
            setCourseTestConfig(config);
        }

        async function fetchCourseProgress() {
            if (rootStore.userStore.isAuth && !isTeacherOrAdmin) {
                const progress = await rootStore.progressStore.getCourseProgress(courseID);
                setCourseProgress(progress);
            }
        }

        if (courseID) {
            fetchCourseTestConfig();
            fetchCourseProgress();
        }
    }, [courseID, rootStore.testConfigCourseStore, rootStore.progressStore, rootStore.userStore.isAuth, isTeacherOrAdmin]);

    const handleDeleteTopic = async () => {
        try {
            const isDeleted = await rootStore.topicStore.deleteTopic(topicID);
            if (isDeleted) {
                navigate(`/courses/${courseID}`);
            }
        } catch (error) {
            console.error('Ошибка при удалении темы:', error);
        } finally {
            setModalActive(false);
        }
    };

    if (!rootStore.userStore.isAuth) {
        return <Navigate to="/login" />;
    }

    if (!topic) {
        return <div>Тема не найдена</div>;
    }

    return (
        <>
            {topic && (
                <div className="flex flex-col gap-8">
                    <h1 className="self-center text-3xl font-semibold">{topic.title}</h1>
                    <ControlPanel
                        back={{ tooltipText: "Вернуться к курсу", onClick: () => navigate(`/courses/${courseID}`) }}
                        edit={{ tooltipText: "Редактировать тему", link: `/courses/${courseID}/topics/${topicID}/edit` }}
                        deleteItem={{ tooltipText: "Удалить тему", onClick: () => setModalActive(true) }}
                        question={{ tooltipText: "Перейти к вопросам", link: `/courses/${courseID}/topics/${topicID}/questions` }}
                    />
                    <DeleteTopicModal
                        active={modalActive}
                        setActive={setModalActive}
                        onDelete={handleDeleteTopic}
                    />
                    <div className="prose">
                        <ReactMarkdown remarkPlugins={[remarkGfm]} >{topic.content}</ReactMarkdown>
                    </div>
                    {visualization &&
                        <Visualization type='preview' />
                    }
                    <TopicNavigation
                        isLastTopic={isLastTopic}
                        courseTestConfig={courseTestConfig}
                        courseProgress={courseProgress}
                        nextTopicAvailable={nextTopicAvailable}
                        isTeacherOrAdmin={isTeacherOrAdmin}
                        testConfig={testConfig}
                    />
                </div>
            )}
        </>
    );
}