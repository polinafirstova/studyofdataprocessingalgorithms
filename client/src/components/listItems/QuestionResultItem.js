import { useEffect, useState } from 'react';
import { FaCheck, FaRegCircle, FaTimes } from 'react-icons/fa';
import { useStore } from '../../contexts/StoreContext';
import Button from '../buttons/Button';
import TextareaField from '../forms/fields/TextareaField';
import TooltipIcon from '../ui/TooltipIcon';

export default function QuestionResultItem({ userAnswer, isEditing, handleCommentChange, onSave }) {
    const { questionStore } = useStore();
    const [question, setQuestion] = useState(null);
    const [comment, setComment] = useState(userAnswer?.comment || "Нет комментария");

    useEffect(() => {
        async function fetchQuestion() {
            try {
                const questionData = await questionStore.getQuestionByID(userAnswer.questionID);
                setQuestion(questionData);
            } catch (error) {
                console.error("Error fetching question:", error);
            }
        }

        fetchQuestion();
    }, [userAnswer.questionID, questionStore]);

    const getOptionResult = (option) => {
        const isCorrect = option.isCorrect;
        const isSelected = Array.isArray(userAnswer?.answer) ?
            userAnswer?.answer?.includes(option._id) :
            userAnswer?.answer === option._id;

        if (isCorrect && isSelected) {
            return <TooltipIcon icon={<FaCheck />} tooltipText="Верно" color="success" />;
        } else if (!isCorrect && isSelected) {
            return <TooltipIcon icon={<FaTimes />} tooltipText="Неверно" color="error" />;
        } else if (isCorrect && !isSelected) {
            return <TooltipIcon icon={<FaRegCircle />} tooltipText="Не выбрано" color="warning1" />;
        }
        return null;
    };

    const getQuestionResultIcon = () => {
        if (userAnswer?.score === 1) {
            return <TooltipIcon icon={<FaCheck />} tooltipText="Верно" color="success" />;
        } else if (userAnswer?.score > 0) {
            return <TooltipIcon icon={<FaRegCircle />} tooltipText="Частично верно" color="warning1" />;
        } else {
            return <TooltipIcon icon={<FaTimes />} tooltipText="Неверно" color="error" />;
        }
    };

    return (
        <>
            {question && (
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <p>{question.text}</p>
                        {getQuestionResultIcon()}
                    </div>
                    {(question.questionType === "multiple-choice" || question.questionType === "single-choice") && (
                        <div className="flex flex-col gap-2">
                            {question.options.map((option, index) => (
                                <div
                                    key={option._id}
                                    className="flex flex-row gap-2 items-center"
                                >
                                    <span>{index + 1}.</span>
                                    <span>{option.text}</span>
                                    {getOptionResult(option)}
                                </div>
                            ))}
                        </div>
                    )}
                    {question.questionType === "open-ended" && (
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <span className="">Ответ:</span>
                                <p className="border border-solid border-primary rounded-3xl p-4 bg-white">{userAnswer?.answer || "Нет ответа"}</p>
                            </div>
                            {isEditing ?
                                <TextareaField
                                    label="Комментарий"
                                    value={comment}
                                    className="!h-[20vh]"
                                    onChange={(e) => {
                                        setComment(e.target.value)
                                        handleCommentChange(userAnswer.questionID, comment)
                                    }}
                                /> :
                                <div className="flex flex-col gap-2">
                                    <span className="">Комментарий:</span>
                                    <p className="border border-solid border-primary rounded-3xl p-4 bg-white">{comment}</p>
                                </div>
                            }
                        </div>
                    )}
                    {isEditing &&
                        <Button onClick={onSave} className={`self-center`}>Сохранить</Button>}
                </div>
            )}
        </>
    );
}