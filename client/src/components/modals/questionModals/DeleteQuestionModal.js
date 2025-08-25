import Button from '../../buttons/Button'
import Modal from '../Modal'

export default function DeleteQuestionModal({ active, setActive, question, onDelete }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className='text-xl font-semibold'>Подтверждение удаления</h1>
            <p>Вы уверены, что хотите удалить этот вопрос?</p>
            <div className='flex flex-col gap-4 self-start max-w-[70vw]'>
                <p className="">{question?.text}</p>
                <ol className="list-decimal pl-5 flex flex-col gap-2">
                    {question?.options.map((option, optionIndex) => (
                        <li key={optionIndex} className="">
                            <div className='flex items-center'>
                                <span>{option.text}</span>
                                {option.isCorrect && (
                                    <span className="ml-2 text-success font-medium">(Правильный)</span>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
            <Button
                onClick={onDelete}
            >
                Удалить
            </Button>
        </Modal>
    )
}
