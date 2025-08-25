import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { useNavigate, useParams } from 'react-router-dom'
import remarkGfm from 'remark-gfm'
import Button from '../../components/buttons/Button'
import TopicList from '../../components/lists/TopicList'
import DeleteCourseModal from '../../components/modals/courseModals/DeleteCourseModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function Course() {
    const { courseID } = useParams()
    const rootStore = useStore()

    const [course, setCourse] = useState(null)
    const [topics, setTopics] = useState(null)
    const [modalActive, setModalActive] = useState(false)
    const navigate = useNavigate()
    const [courseProgress, setCourseProgress] = useState(null);

    useEffect(() => {
        async function fetchCourse() {
            try {
                const response = await rootStore.courseStore.getCourseByID(courseID)
                setCourse(response)
            } catch (error) {
                console.error('Ошибка при загрузке курса:', error)
            }
        }

        if (courseID && !course) {
            fetchCourse()
        }
    }, [courseID, rootStore.courseStore, rootStore.courseStore.course])

    useEffect(() => {
        async function fetchTopics() {
            try {
                console.log(courseID)
                const response = await rootStore.topicStore.getTopicsForCourse(courseID)
                setTopics(response)
            } catch (error) {
                console.error('Ошибка при загрузке тем курса:', error)
            }
        }

        console.log(topics)
        if (courseID && !topics) {
            fetchTopics()
        }
    }, [courseID, rootStore.topicStore])

    useEffect(() => {
        async function fetchCourseProgress() {
            if (rootStore.userStore.isAuth) {
                const progress = await rootStore.progressStore.getCourseProgress(courseID);
                setCourseProgress(progress);
            }
        }

        fetchCourseProgress();
    }, [courseID, rootStore.userStore.isAuth, rootStore.progressStore]);

    const handleDeleteCourse = async () => {
        try {
            const isDeleted = await rootStore.courseStore.deleteCourse(courseID)
            if (isDeleted) {
                navigate('/courses')
            }
        } catch (error) {
            console.error('Ошибка при удалении курса:', error)
        } finally {
            setModalActive(false)
        }
    };

    const handleStartCourse = async () => {
        if (rootStore.userStore.isAuth) {
            await rootStore.progressStore.createCourseProgress(courseID);
            setCourseProgress({ isCompleted: false, score: 0 });
            navigate(`/courses/${courseID}/topics/${topics[0]._id}`);
        }
    };

    const handleContinueCourse = () => {
        if (rootStore.userStore.isAuth && topics) {
            let nextTopic = topics.find(topic => {
                const topicProgress = rootStore.progressStore.topicProgresses.find(tp => tp.topicID === topic._id);
                return !topicProgress || !topicProgress.isCompleted;
            });

            if (!nextTopic) {
                nextTopic = topics[topics.length - 1];
            }

            navigate(`/courses/${courseID}/topics/${nextTopic._id}`);
        }
    };

    if (!course) {
        return <div>Курс не найден</div>
    }

    return (
        <>
            {course && (
                <div className="flex flex-col gap-8">
                    <h1 className="self-center text-3xl font-semibold">{course.title}</h1>
                    <ControlPanel
                        back={{ tooltipText: "Вернуться к списку курсов", onClick: () => navigate('/courses') }}
                        edit={{ tooltipText: "Редактировать курс", link: `/courses/${courseID}/edit` }}
                        deleteItem={{ tooltipText: "Удалить курс", onClick: () => setModalActive(true) }}
                        assessment={{ tooltipText: "Перейти к тестам", link: `/courses/${courseID}/assessment` }}
                    />
                    <DeleteCourseModal
                        active={modalActive}
                        setActive={setModalActive}
                        onDelete={handleDeleteCourse}
                    />
                    <div className="prose">
                        <ReactMarkdown remarkPlugins={[remarkGfm]} >{course.description}</ReactMarkdown>
                    </div>
                    <TopicList
                        courseID={courseID}
                        topics={topics}
                        setTopics={setTopics}
                        isEdit={false}
                    />
                    {topics && rootStore.userStore.isAuth && (
                        courseProgress ? (
                            <Button
                                className="self-center"
                                onClick={handleContinueCourse}
                            >
                                Продолжить курс
                            </Button>
                        ) : (
                            <Button
                                className="self-center"
                                onClick={handleStartCourse}
                            >
                                Начать курс
                            </Button>
                        )
                    )}
                </div >
            )
            }
        </>
    )
}