import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/buttons/Button';
import TopicForm from '../../components/forms/TopicForm';
import DeleteTopicModal from '../../components/modals/topicModals/DeleteTopicModal';
import ControlPanel from '../../components/ui/ControlPanel';
import Visualization from '../../components/visualization/Visualization';
import { useStore } from '../../contexts/StoreContext';

export default function TopicEdit() {
    const { courseID, topicID } = useParams();
    const rootStore = useStore();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [topic, setTopic] = useState(null);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [modalDeleteActive, setModalDeleteActive] = useState(false);
    const [topicQuestions, setTopicQuestions] = useState([]);
    const [onCheck, setOnCheck] = useState(false);
    const [visualization, setVisualization] = useState(null);

    useEffect(() => {
        async function fetchCourse() {
            try {
                const response = await rootStore.courseStore.getCourseByID(courseID);
                setCourse(response);
            } catch (error) {
                console.error('Ошибка при загрузке курса:', error);
            }
        }

        if (courseID && !course) {
            fetchCourse();
        }
    }, [courseID, rootStore.courseStore, course]);

    useEffect(() => {
        async function fetchTopic() {
            try {
                const response = await rootStore.topicStore.getTopicByID(topicID);
                setTopic(response);
                setTitle(response.title);
                setContent(response.content);
                setTopicQuestions(response.questions || []);
            } catch (error) {
                console.error('Ошибка при загрузке темы:', error);
            }
        }

        if (topicID && !topic) {
            fetchTopic();
        }
    }, [topicID, rootStore.topicStore]);

    useEffect(() => {
        async function fetchVisualization(visualizationID) {
            const data = await rootStore.visualizationStore.getVisualizationByID(visualizationID);
            setVisualization(data);
            console.log(data);
        }

        if (topicID && topic?.visualizationID && !visualization) {
            fetchVisualization(topic.visualizationID);
        }
    }, [topicID, topic?.visualizationID]);

    if (!rootStore.userStore.isAuth && (!rootStore.userStore.isAdmin || !rootStore.userStore.isTeacher)) {
        return <Navigate to={`/courses/${courseID}/topics/${topicID}`} />;
    }

    const handleUpdateTopic = async () => {
        if (onCheck) {
            try {
                const isUpdate = await rootStore.topicStore.updateTopic(topicID, title, content);
                if (isUpdate) {
                    navigate(`/courses/${courseID}/topics/${topicID}`);
                }
            } catch (error) {
                console.error('Ошибка при обновлении темы:', error);
            }
        }
    };

    const handleDeleteTopic = async () => {
        try {
            const isDelete = await rootStore.topicStore.deleteTopic(topicID);
            if (isDelete) {
                navigate(`/courses/${courseID}`);
            }
        } catch (error) {
            console.error('Ошибка при удалении темы:', error);
        } finally {
            setModalDeleteActive(false);
        }
    };

    if (!topic) {
        return <div>Тема не найдена</div>;
    }

    if (!course) {
        return <div>Курс не найден</div>;
    }

    return (
        <>
            {topic && (
                <div className="flex flex-col gap-8">
                    <h1 className="self-center text-3xl font-semibold">Редактирование темы</h1>
                    <ControlPanel
                        back={{ tooltipText: "Вернуться к теме", onClick: () => navigate(`/courses/${courseID}/topics/${topicID}`) }}
                        deleteItem={{ tooltipText: "Удалить тему", onClick: () => setModalDeleteActive(true) }}
                        question={{ tooltipText: "Перейти к вопросам", link: `/courses/${courseID}/topics/${topicID}/questions` }}
                        visualization={{
                            tooltipText: "Перейти к визуализации",
                            link: visualization ? `/courses/${courseID}/topics/${topicID}/visualization/${topic?.visualizationID}/edit` :
                                `/courses/${courseID}/topics/${topicID}/visualization/edit`
                        }}
                    />
                    <DeleteTopicModal
                        active={modalDeleteActive}
                        setActive={setModalDeleteActive}
                        onDelete={handleDeleteTopic}
                    />
                    <TopicForm
                        topic={topic}
                        setTitle1={setTitle}
                        setContent1={setContent}
                        setOnCheck={setOnCheck}
                    />
                    {visualization &&
                        <Visualization type='preview' />
                    }
                    <Button
                        className="self-center"
                        onClick={handleUpdateTopic}
                    >
                        Сохранить
                    </Button>
                </div>
            )}
        </>
    );
}