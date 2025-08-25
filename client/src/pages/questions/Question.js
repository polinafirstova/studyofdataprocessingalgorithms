import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import QuestionItem from '../../components/listItems/QuestionItem'
import DeleteQuestionModal from '../../components/modals/questionModals/DeleteQuestionModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function Question() {
    const { courseID, topicID, questionID } = useParams()
    const { topicStore, userStore, questionStore } = useStore()

    const [topic, setTopic] = useState(null)
    const [question, setQuestion] = useState(null)
    const [modalDeleteActive, setModalDeleteActive] = useState(false)

    const navigate = useNavigate()

    useEffect(() => {
        async function fetchQuestion() {
            try {
                const questionData = await questionStore.getQuestionByID(questionID)
                setQuestion(questionData)

                const topicData = await topicStore.getTopicByID(topicID)
                setTopic(topicData)
            } catch (error) {
                console.error('Ошибка при загрузке данных:', error)
            }
        }

        if (questionID || topicID) {
            fetchQuestion()
        }
    }, [questionID, topicID, topicStore, questionStore])

    const handleDeleteQuestion = async () => {
        try {
            const isDelete = await questionStore.deleteQuestion(question?._id, topicID)
            if (isDelete) {
                setModalDeleteActive(false);
            }
        } catch (e) {
            console.log(e)
        }
    }

    if (!userStore.isAuth && (!userStore.isAdmin || !userStore.isTeacher)) {
        return <Navigate to={`/courses/${courseID}/topics/${topicID}`} />
    }

    return (
        <>
            {question &&
                <div className="flex flex-col gap-8">
                    <h1 className="self-center text-3xl font-semibold">Вопрос по теме «{topic?.title}»</h1>
                    <ControlPanel
                        back={{
                            tooltipText: "Вернуться к списку вопросов",
                            onClick: () => navigate(`/courses/${courseID}/topics/${topicID}/questions`)
                        }}
                        edit={{
                            tooltipText: "Редактировать вопрос",
                            onClick: () => navigate(`/courses/${courseID}/topics/${topicID}/questions/${questionID}/edit`)
                        }}
                        deleteItem={{
                            tooltipText: "Удалить вопрос",
                            onClick: () => setModalDeleteActive(true)
                        }}
                    />
                    <DeleteQuestionModal
                        active={modalDeleteActive}
                        setActive={setModalDeleteActive}
                        question={question}
                        onDelete={handleDeleteQuestion}
                    />
                    <QuestionItem
                        question={question}
                    />
                </div>
            }
        </>
    )
}