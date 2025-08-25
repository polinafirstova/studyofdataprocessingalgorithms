import { Link, useParams } from 'react-router-dom'

export default function QuestionItem({ question }) {
    const { courseID, topicID } = useParams()

    return (
        <Link to={`/courses/${courseID}/topics/${topicID}/questions/${question._id}`}>
            <div className='flex flex-col gap-4'>
                <p className="">{question.text}</p>
                <ol className="list-decimal pl-5 flex flex-col gap-4">
                    {question.options.map((option, optionIndex) => (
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
        </Link>
    )
}
