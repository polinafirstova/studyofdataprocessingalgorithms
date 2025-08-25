import { useState } from 'react'
import { FaPlus } from "react-icons/fa"
import OptionFields from '../forms/fields/OptionFields'
import DeleteOptionModal from '../modals/questionModals/DeleteOptionModal'

export default function OptionList({
    question,
    setQuestion,
    optionsMessage,
    answerMessage,
    answersMessage,
    optionIndexMessage
}) {
    const [optionToDeleteIndex, setOptionToDeleteIndex] = useState(null)
    const [deleteOptionConfirmActive, setDeleteOptionConfirmActive] = useState(false)

    return (
        <>
            <div className='flex flex-col gap-3 w-full'>
                <span className='text-base'>Варианты ответа:</span>
                <label style={!optionsMessage ? { display: 'none' } : { color: '#FF4B36' }}>{optionsMessage}</label>
                <label style={!answerMessage ? { display: 'none' } : { color: '#FF4B36' }}>{answerMessage}</label>
                <label style={!answersMessage ? { display: 'none' } : { color: '#FF4B36' }}>{answersMessage}</label>
                <ol className='list-decimal flex flex-col gap-4 w-full pl-5'>
                    {question.options.map((option, index) => (
                        <OptionFields
                            key={index}
                            option={option}
                            index={index}
                            question={question}
                            setQuestion={setQuestion}
                            message={optionIndexMessage}
                            setOptionToDeleteIndex={setOptionToDeleteIndex}
                            setDeleteOptionConfirmActive={setDeleteOptionConfirmActive}
                        />
                    ))}
                </ol>
                <DeleteOptionModal
                    active={deleteOptionConfirmActive}
                    setActive={setDeleteOptionConfirmActive}
                    question={question}
                    setQuestion={setQuestion}
                    optionToDeleteIndex={optionToDeleteIndex}
                    setOptionToDeleteIndex={setOptionToDeleteIndex}
                />
            </div >
            <button
                className="flex items-center self-start rounded-full py-2 px-6 text-primary hover:bg-secondary-500"
                onClick={() =>
                    setQuestion((prev) => ({
                        ...prev,
                        options: [
                            ...prev.options,
                            { text: '', isCorrect: false },
                        ],
                    }))
                }
            >
                <FaPlus className="mr-2" /> Добавить вариант ответа
            </button>
        </>
    )
}
