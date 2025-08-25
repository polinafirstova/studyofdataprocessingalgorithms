import { FaRegCheckCircle, FaRegCircle } from "react-icons/fa";
import TextareaField from '../forms/fields/TextareaField';

export default function TestQuestionItem({ question, answer, onAnswerChange }) {

    const handleOptionCheckboxChange = (option) => (e) => {
        const { questionType } = question;
        const checked = e.target.checked;

        if (questionType === 'single-choice') {
            onAnswerChange(question._id, checked ? option._id : null);
        } else if (questionType === 'multiple-choice') {
            let newAnswer = answer ? [...answer] : [];
            if (checked) {
                newAnswer.push(option._id);
            } else {
                newAnswer = newAnswer.filter(optionId => optionId !== option._id);
            }
            onAnswerChange(question._id, newAnswer);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <p className="">{question.text}</p>
            {(question.questionType === "single-choice" || question.questionType === "multiple-choice") && (
                <div className="flex flex-col gap-2">
                    {question.options.map(option => (
                        <label key={option._id} className='flex items-center cursor-pointer'>
                            <input
                                type='checkbox'
                                name={`question-${question._id}`}
                                value={option.text}
                                checked={answer?.includes(option._id)}
                                className='absolute -z-10 opacity-0'
                                onChange={handleOptionCheckboxChange(option)}
                            />
                            {answer?.includes(option._id) ? (
                                <FaRegCheckCircle className="text-success" />
                            ) : (
                                <FaRegCircle className="text-gray-400" />
                            )}
                            <span className={`ml-2`}>{option.text}</span>
                        </label>
                    ))}
                </div>
            )}
            {question.questionType === "open-ended" && (
                <TextareaField
                    className={`!h-[20vh]`}
                    onChange={(e) => onAnswerChange(question._id, e.target.value)}
                    value={answer || ""}
                    placeholder={"Введите свой ответ"}
                />
            )}
        </div>
    );
}