import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/buttons/Button';
import ControlPanel from '../../components/ui/ControlPanel';
import { useStore } from '../../contexts/StoreContext';

export default function TestLanding() {
    const { courseID, topicID } = useParams();
    const { courseStore, topicStore, progressStore, testStore } = useStore();
    const navigate = useNavigate();

    const [entity, setEntity] = useState(null);
    const [testAttempts, setTestAttempts] = useState([]);
    const testType = topicID ? 'topic' : 'course';
    const entityID = topicID || courseID;
    const entityName = testType === 'topic' ? 'теме' : 'курсу';
    const testLandingRoute = testType === 'topic' ? `/courses/${courseID}/topics/${topicID}` : `/courses/${courseID}`;

    useEffect(() => {
        async function fetchEntity() {
            try {
                const response = testType === 'topic'
                    ? await topicStore.getTopicByID(topicID)
                    : await courseStore.getCourseByID(courseID);

                setEntity(response);
            } catch (error) {
                console.error(`Ошибка при загрузке ${entityName}:`, error);
            }
        }

        if (!entity) {
            fetchEntity();
        }
    }, [topicID, courseID, courseStore, topicStore, testType, entity]);

    useEffect(() => {
        async function fetchTestAttempts() {
            const attempts = testType === 'topic'
                ? await progressStore.getTestProgressByTopicID(topicID)
                : await progressStore.getTestProgressByCourseID(courseID);
            setTestAttempts(attempts);
            console.log(attempts)
        }

        fetchTestAttempts();
    }, [topicID, courseID, progressStore, testType]);

    const handleStartTest = async () => {
        const test = await testStore.createTest(entityID, testType);
        if (test) {
            navigate(`${testLandingRoute}/tests/${test._id}`);
        } else {
            console.error("Failed to create test");
        }
    };

    const handleContinueTest = (testID) => {
        navigate(`${testLandingRoute}/tests/${testID}`);
    };

    const handleTestResult = (testID) => {
        navigate(`${testLandingRoute}/tests/${testID}/result`);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('ru-RU');
    };

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-3xl font-semibold self-center">Тестирование по {entityName} «{entity?.title}»</h1>
            <ControlPanel
                back={{ tooltipText: `Назад к ${entityName}`, onClick: () => navigate(testLandingRoute) }}
            />
            <p className='text-lg'>В этом тесте вы сможете проверить свои знания по {entityName} «{entity?.title}». У вас неограниченное количество попыток, и вы всегда можете вернуться к материалам {testType === 'topic' ? 'темы' : 'курса'}, чтобы освежить память. Тест автоматически сохранится, если вы захотите сделать перерыв.</p>
            {testAttempts && testAttempts.length > 0 && (
                <div className="flex flex-col gap-4">
                    <p className='self-center text-lg font-semibold'>Предыдущие попытки:</p>
                    <ul className="flex flex-col">
                        {testAttempts.map(attempt => (
                            <li key={attempt._id} className="flex justify-between items-center border-b p-3 border-secondary last:border-b-0">
                                <div>
                                    Дата: {formatDate(attempt.date)}
                                    {attempt.status === "completed" && (
                                        <span>, Результат: {attempt.score}%</span>
                                    )}
                                </div>
                                {attempt.status === "in progress" ? (
                                    <Button onClick={() => handleContinueTest(attempt.testID)}>Продолжить</Button>
                                ) : (<Button onClick={() => handleTestResult(attempt.testID)}>Просмотр</Button>)}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            <Button className="self-center" onClick={handleStartTest}>Начать тест</Button>
        </div>
    );
}