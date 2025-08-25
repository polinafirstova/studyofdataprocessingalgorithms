import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/buttons/Button';
import TestQuestionList from '../../components/lists/TestQuestionList';
import ControlPanel from '../../components/ui/ControlPanel';
import { useStore } from '../../contexts/StoreContext';

export default function Test() {
    const { courseID, topicID, testID } = useParams();
    const { testStore } = useStore();
    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const testType = topicID ? 'topic' : 'course';

    useEffect(() => {
        async function fetchTest() {
            try {
                const test = await testStore.getTestByID(testID);
                if (test) {
                    setQuestions(test.questions);

                    const testResult = await testStore.getTestResultByTestID(testID);
                    console.log(testResult)
                    if (testResult && testResult.userAnswers) {
                        const transformedAnswers = {};
                        testResult.userAnswers.forEach(userAnswer => {
                            transformedAnswers[userAnswer.questionID] = userAnswer.answer;
                        });
                        setAnswers(transformedAnswers);
                    } else {
                        const initialAnswers = {};
                        test.questions.forEach(question => {
                            initialAnswers[question._id] = question.questionType === 'multiple-choice' ? [] : null;
                        });
                        setAnswers(initialAnswers);
                    }
                    console.log(answers)
                } else {
                    console.error("Test not found");
                }
            } catch (error) {
                console.error("Error fetching test or answers:", error);
            }
        }

        fetchTest();
    }, [testID, testStore]);

    const handleAnswerChange = async (questionID, answer) => {
        setAnswers(prevAnswers => {
            const newAnswers = { ...prevAnswers, [questionID]: answer };
            testStore.updateTestResult(testID, newAnswers)
                .then(success => {
                    if (success) {
                        console.log(`Successfully updated answer for question ${questionID}`);
                    } else {
                        console.error(`Failed to update answer for question ${questionID}`);
                    }
                });
            return newAnswers;
        });
    };

    const handleSubmit = async () => {
        try {
            console.log(answers)
            const result = await testStore.checkTest(testID, answers);

            const redirectRoute = testType === 'topic'
                ? `/courses/${courseID}/topics/${topicID}/tests/${testID}/result`
                : `/courses/${courseID}/tests/${testID}/result`;

            if (result) {
                console.log("Test completed successfully:", result);
                navigate(redirectRoute);
            } else {
                console.error("Failed to complete test");
            }
        } catch (error) {
            console.error("Error during test completion:", error);
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-3xl font-semibold self-center">Прохождение теста</h1>
            <ControlPanel
                back={{
                    tooltipText: `Вернуться к ${testType === 'topic' ? 'теме' : 'курсу'}`,
                    onClick: () => navigate(`${testType === 'topic' ?
                        `/courses/${courseID}/topics/${topicID}` : `/courses/${courseID}`}`)
                }}
            />
            <TestQuestionList questions={questions} answers={answers} onAnswerChange={handleAnswerChange} />
            <Button className={'self-center'} onClick={handleSubmit}>Завершить тест</Button>
        </div>
    );
}