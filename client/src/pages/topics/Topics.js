import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import TopicList from '../../components/lists/TopicList'
import CreateTopicModal from '../../components/modals/topicModals/CreateTopicModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function Topics() {
    const { courseID } = useParams()
    const rootStore = useStore()
    const navigate = useNavigate()
    const [course, setCourse] = useState(null)
    const [topics, setTopics] = useState(null)
    const [modalCreateTopicActive, setModalCreateTopicActive] = useState(false)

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
    }, [courseID, rootStore.courseStore, course])

    useEffect(() => {
        async function fetchTopics() {
            try {
                const response = await rootStore.topicStore.getTopicsForCourse(courseID)
                setTopics(response)
            } catch (error) {
                console.error('Ошибка при загрузке тем курса:', error)
            }
        }

        if (courseID && !topics) {
            fetchTopics()
        }
    }, [courseID, rootStore.topicStore, topics])

    const handleCreateTopic = async (titleTopic, content) => {
        try {
            const response = await rootStore.topicStore.createTopic(courseID, titleTopic, content)
            if (response) {
                setTopics([...topics, response]);
                return true;
            }
        } catch (error) {
            console.error('Ошибка при создании темы:', error);
        }
        return false;
    }

    if (!rootStore.userStore.isAuth) {
        return <Navigate to={`/courses/${courseID}`} />
    }

    if (!course) {
        return <div>Курс не найден</div>
    }

    return (
        <>
            {course &&
                <div className="flex flex-col gap-8">
                    <h1 className="self-center text-3xl font-semibold">{course.title}</h1>
                    {(rootStore.userStore.isAdmin || rootStore.userStore.isTeacher) &&
                        <>
                            <ControlPanel
                                back={{ tooltipText: 'Вернуться к курсу', onClick: () => navigate(`/courses/${courseID}`) }}
                                add={{ tooltipText: 'Добавить тему', onClick: () => setModalCreateTopicActive(true) }}
                            />
                            <CreateTopicModal
                                active={modalCreateTopicActive}
                                setActive={setModalCreateTopicActive}
                                onCreate={handleCreateTopic}
                            />
                        </>
                    }
                    <TopicList
                        topics={topics}
                        isEdit={false}
                    />
                </div>
            }
        </>
    )
}