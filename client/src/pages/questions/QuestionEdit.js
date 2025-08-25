import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import QuestionForm from '../../components/forms/QuestionForm'
import DeleteQuestionModal from '../../components/modals/questionModals/DeleteQuestionModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function QuestionEdit() {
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

    const handleEditQuestion = async (editQuestion, correctAnswer) => {
        try {
            const updatedQuestion = await questionStore.updateQuestion(topicID, questionID, editQuestion, correctAnswer)
            if (updatedQuestion) {
                navigate(`/courses/${courseID}/topics/${topicID}/questions/${questionID}`)
            }
        } catch (e) {
            console.log(e)
        }
    }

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
                    <h1 className='self-center text-3xl font-semibold'>Редактирование вопроса по теме «{topic?.title}»</h1>
                    <ControlPanel
                        back={{
                            tooltipText: "Вернуться к вопросу",
                            onClick: () => navigate(`/courses/${courseID}/topics/${topicID}/questions/${questionID}`)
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
                    <QuestionForm
                        question={question}
                        onSave={handleEditQuestion}
                        buttonTitle={'Сохранить'}
                    />
                </div>
            }
        </>
    )
}