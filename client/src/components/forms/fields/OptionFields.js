import { FaMinus, FaRegCheckCircle, FaRegCircle } from "react-icons/fa"
import Input from '../../Input'

export default function OptionFields({ option, index, question, setQuestion, message, setOptionToDeleteIndex, setDeleteOptionConfirmActive }) {
    const handleOptionCheckboxChange = (index) => {
        const { questionType } = question

        if (questionType === 'single-choice') {
            setQuestion((prev) => ({
                ...prev,
                options: prev.options.map((option, i) => ({
                    ...option,
                    isCorrect: i === index,
                })),
            }))
        } else if (questionType === 'multiple-choice') {
            setQuestion((prev) => {
                const newOptions = [...prev.options];
                newOptions[index].isCorrect = !newOptions[index].isCorrect;
                return { ...prev, options: newOptions };
            })
        }
    }

    return (
        <div>
            <li className='w-full'>
                <div className='flex flex-row gap-4'>
                    <Input
                        className='flex-grow'
                        type="text"
                        placeholder="Вариант ответа"
                        value={option.text}
                        onChange={(e) =>
                            setQuestion((prev) => {
                                const newOptions = [...prev.options]
                                newOptions[index].text = e.target.value
                                return { ...prev, options: newOptions }
                            })
                        }
                    />
                    <label className='flex items-center cursor-pointer'>
                        <input
                            type='checkbox'
                            checked={option.isCorrect}
                            className='absolute -z-10 opacity-0'
                            onChange={(() => handleOptionCheckboxChange(index))}
                        />
                        {option.isCorrect ? (
                            <FaRegCheckCircle className="text-success" />
                        ) : (
                            <FaRegCircle className="text-gray-400" />
                        )}
                        <span className={`ml-2`}>Правильный ответ</span>
                    </label>
                    <button
                        className="text-error-900 hover:text-error"
                        onClick={() => {
                            if (!option.text.trim()) {
                                if (question.options.length > 1) {
                                    setQuestion((prev) => {
                                        const newOptions = [...prev.options]
                                        newOptions.splice(index, 1)
                                        return { ...prev, options: newOptions }
                                    });
                                }
                            } else {
                                setOptionToDeleteIndex(index)
                                setDeleteOptionConfirmActive(true)
                            }
                        }}
                    >
                        <FaMinus />
                    </button>
                </div>
            </li>
            <label style={!message[index] ? { display: 'none' } : { color: '#FF4B36' }}>{message[index]}</label>
        </div>
    )
}
