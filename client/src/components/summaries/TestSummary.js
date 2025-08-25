
export default function TestSummary({ testResult }) {
    const correctAnswersCount = testResult.userAnswers.filter(ua => ua.score === 1).length;
    const partialAnswersCount = testResult.userAnswers.filter(ua => ua.score > 0 && ua.score < 1).length;
    const incorrectAnswersCount = testResult.userAnswers.filter(ua => ua.score === 0).length;

    const scrollToQuestion = (questionIndex) => {
        const element = document.getElementById(`question-${questionIndex}`);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    const getIndicatorColor = (score) => {
        if (score === 1) {
            return 'bg-success-800';
        } else if (score > 0) {
            return 'bg-warning1';
        } else {
            return 'bg-error';
        }
    };

    return (
        <div className="flex flex-col gap-4 border border-primary rounded-3xl p-4 bg-white">
            <div className="text-lg">
                Итоговый результат: {testResult.score} %
            </div>
            <div className="flex flex-col gap-2">
                <div>
                    Правильно: {correctAnswersCount}/{testResult.userAnswers.length}
                </div>
                <div>
                    Частично верно: {partialAnswersCount}/{testResult.userAnswers.length}
                </div>
                <div>
                    Неверно: {incorrectAnswersCount}/{testResult.userAnswers.length}
                </div>
            </div>
            <div className="flex flex-wrap gap-2">
                {testResult.userAnswers.map((userAnswer, index) => (
                    <button
                        key={index}
                        onClick={() => scrollToQuestion(index)}
                        className={`w-8 h-8 rounded-full ${getIndicatorColor(userAnswer.score)}`}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>
        </div>
    );
}
