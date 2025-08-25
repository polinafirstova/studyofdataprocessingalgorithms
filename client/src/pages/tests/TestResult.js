import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/buttons/Button';
import QuestionResultList from '../../components/lists/QuestionResultList';
import TestSummary from '../../components/summaries/TestSummary';
import ControlPanel from '../../components/ui/ControlPanel';
import { useStore } from '../../contexts/StoreContext';

export default function TestResult() {
    const { courseID, topicID, testID } = useParams();
    const { testStore } = useStore();
    const navigate = useNavigate()
    const [testResult, setTestResult] = useState(null);
    const testType = topicID ? 'topic' : 'course';
    const testLandingRoute = testType === 'topic' ? `/courses/${courseID}/topics/${topicID}/tests` : `/courses/${courseID}/tests`;

    useEffect(() => {
        async function fetchTestResult() {
            try {
                const result = await testStore.getTestResultByTestID(testID);
                setTestResult(result);
            } catch (error) {
                console.error("Error fetching test result:", error);
            }
        }

        fetchTestResult();
    }, [testID, testStore]);

    return (
        <>
            {testResult && (
                <div className="flex flex-col gap-8">
                    <h1 className="text-3xl font-semibold self-center">Результаты теста</h1>
                    <ControlPanel
                        back={{ tooltipText: 'Вернуться к результатам', onClick: () => navigate(testLandingRoute) }}
                    />
                    <TestSummary testResult={testResult} />
                    <QuestionResultList testResult={testResult} />
                    <Link className={`self-center`} to={testLandingRoute}>
                        <Button className={`self-center`}>Завершить просмотр</Button>
                    </Link>
                </div>
            )}
        </>
    );
}