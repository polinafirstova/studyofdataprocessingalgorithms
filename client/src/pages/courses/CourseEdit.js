import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import Button from '../../components/buttons/Button'
import CourseForm from '../../components/forms/CourseForm'
import TopicList from '../../components/lists/TopicList'
import DeleteCourseModal from '../../components/modals/courseModals/DeleteCourseModal'
import CreateTopicModal from '../../components/modals/topicModals/CreateTopicModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function CourseEdit() {
    const { courseID } = useParams()
    const rootStore = useStore()

    const [course, setCourse] = useState(null)
    const [topics, setTopics] = useState([])
    const [newOrder, setNewOrder] = useState([])
    const [title, setTitle] = useState()
    const [description, setDescription] = useState()
    const [modalDeleteActive, setModalDeleteActive] = useState(false)
    const [modalCreateTopicActive, setModalCreateTopicActive] = useState(false)
    const [redirectTo, setRedirectTo] = useState(null)

    // useEffect(() => {
    //     if (localStorage.getItem('accessToken')) {
    //         userStore.checkAuth()
    //     }
    // }, [userStore])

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
                const response = await rootStore.topicStore.getTopicsForCourse(courseID)
                setTopics(response)
            } catch (error) {
                console.error('Ошибка при загрузке тем курса:', error)
            }
        }

        if (topics.length !== rootStore.topicStore.topics.length) {
            fetchTopics()
        }
    }, [courseID, rootStore.topicStore.topics])

    if (!rootStore.userStore.isAuth && (!rootStore.userStore.isAdmin || !rootStore.userStore.isTeacher)) {
        return <Navigate to={`/courses/${courseID}`} />
    }

    const handleDeleteCourse = async () => {
        try {
            const isDeleted = await rootStore.courseStore.deleteCourse(courseID)
            if (isDeleted) {
                setRedirectTo('/courses')
            }
        } catch (error) {
            console.error('Ошибка при удалении курса:', error)
        } finally {
            setModalDeleteActive(false)
        }
    }

    const handleUpdateCourse = async () => {
        try {
            if (newOrder) {
                const isUpdated = await rootStore.courseStore.updateCourse(
                    courseID,
                    title,
                    description,
                    newOrder
                )
                if (isUpdated) {
                    setRedirectTo(`/courses/${courseID}`)
                }
            } else {
                const isUpdated = await rootStore.courseStore.updateCourse(
                    courseID,
                    title,
                    description
                )
                if (isUpdated) {
                    setRedirectTo(`/courses/${courseID}`)
                }
            }
        } catch (error) {
            console.error('Ошибка при обновлении курса:', error)
        }
    }

    const handleCreateTopic = async (titleTopic, content) => {
        try {
            const isCreate = await rootStore.topicStore.createTopic(courseID, titleTopic, content);
            if (isCreate) {
                setRedirectTo(`/courses/${courseID}/edit`)
                const response = await rootStore.topicStore.getTopicsForCourse(courseID)
                setTopics(response)
                return true
            }
        } catch (error) {
            console.error('Ошибка при создании темы:', error);
        }
        return false;
    };

    if (!course) {
        return <div>Курс не найден</div>
    }

    return (
        <>
            {course && (
                <div className="flex flex-col gap-8">
                    <h1 className="self-center text-3xl font-semibold">Редактирование курса</h1>
                    <ControlPanel
                        back={{ tooltipText: 'Вернуться к курсу', onClick: () => setRedirectTo(`/courses/${courseID}`) }}
                        add={{ tooltipText: 'Добавить тему', onClick: () => setModalCreateTopicActive(true) }}
                        deleteItem={{ tooltipText: 'Удалить курс', onClick: () => setModalDeleteActive(true) }}
                    />
                    <DeleteCourseModal
                        active={modalDeleteActive}
                        setActive={setModalDeleteActive}
                        onDelete={handleDeleteCourse}
                    />
                    <CourseForm
                        course={course}
                        setTitle1={setTitle}
                        setDescription1={setDescription}
                        buttonTitle={'Обновить'}
                    />
                    <TopicList
                        courseID={courseID}
                        topics={topics}
                        setTopics={setTopics}
                        newOrder={newOrder}
                        setNewOrder={setNewOrder}
                        isEdit={true}
                    />
                    <Button
                        className='self-start'
                        onClick={() => setModalCreateTopicActive(true)}
                    >
                        Добавить тему
                    </Button>
                    <CreateTopicModal
                        active={modalCreateTopicActive}
                        setActive={setModalCreateTopicActive}
                        onCreate={handleCreateTopic}
                    />
                    <Button
                        className='self-center'
                        onClick={handleUpdateCourse}
                    >
                        Сохранить изменения
                    </Button>
                    {redirectTo && <Navigate to={redirectTo} />}
                </div>
            )}
        </>
    )
}