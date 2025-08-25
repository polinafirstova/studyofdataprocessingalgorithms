import { useState } from 'react';
import { HiOutlinePencil, HiOutlineTrash } from "react-icons/hi2";
import { Link, useParams } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';
import QuestionItem from '../listItems/QuestionItem';
import DeleteQuestionModal from '../modals/questionModals/DeleteQuestionModal';
import {
    VscAdd,
    VscArrowLeft,
    VscChecklist,
    VscChromeClose,
    VscEdit,
    VscGraphScatter,
    VscQuestion,
    VscSettingsGear,
    VscTrash
} from "react-icons/vsc";

export default function QuestionList({ questions, questionTypeCounts }) {
    const { courseID, topicID } = useParams()
    const { questionStore } = useStore()

    const [questionToDelete, setQuestionToDelete] = useState(null);
    const [deleteQuestionConfirmActive, setDeleteQuestionConfirmActive] = useState(false)

    const handleDeleteQuestion = async () => {
        try {
            const isDelete = await questionStore.deleteQuestion(questionToDelete?._id, topicID)
            if (isDelete) {
                setDeleteQuestionConfirmActive(false);
            }
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <div className="flex flex-col gap-4">
            {questions?.length > 0 ? (
                <>
                    <div className='flex justify-between'>
                        <span>Всего вопросов: {questionTypeCounts.total}</span>
                        <span>Один ответ: {questionTypeCounts['single-choice'] || 0}</span>
                        <span>Несколько ответов: {questionTypeCounts['multiple-choice'] || 0}</span>
                        <span>Развернутый ответ: {questionTypeCounts['open-ended'] || 0}</span>
                    </div>
                    {questions.map((question, index) => (
                        <div key={question._id} className="border-b border-secondary pb-4 last:border-b-0 flex flex-col gap-2">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-lg">Вопрос {index + 1}:</span>
                                <div className="flex gap-2">
                                    <Link to={`/courses/${courseID}/topics/${topicID}/questions/${question._id}/edit`}                                    >
                                        <VscEdit size={20} className='text-primary' />
                                    </Link>
                                    <button
                                        onClick={() => {
                                            setQuestionToDelete(question)
                                            setDeleteQuestionConfirmActive(true);
                                        }}
                                        className='text-error-900 hover:text-error'
                                    >
                                        <VscTrash size={22} />
                                    </button>
                                </div>
                            </div>
                            <QuestionItem
                                question={question}
                            />
                        </div>
                    ))}
                </>
            ) : (
                <p>Нет вопросов для данной темы</p>
            )}
            <DeleteQuestionModal
                active={deleteQuestionConfirmActive}
                setActive={setDeleteQuestionConfirmActive}
                question={questionToDelete}
                onDelete={handleDeleteQuestion}
            />
        </div>
    )
}
