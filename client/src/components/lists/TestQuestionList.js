import TestQuestionItem from '../listItems/TestQuestionItem';

export default function TestQuestionList({ questions, answers, onAnswerChange }) {
    return (
        <div className="flex flex-col gap-4">
            {questions.map((question, index) => (
                <div key={question._id} className="border-b border-secondary pb-4 last:border-b-0 flex flex-col gap-2">
                    <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-lg text-primary">Вопрос {index + 1}:</span>
                    </div>
                    <TestQuestionItem question={question} answer={answers[question._id]} onAnswerChange={onAnswerChange} />
                </div>
            ))}
        </div>
    );
}