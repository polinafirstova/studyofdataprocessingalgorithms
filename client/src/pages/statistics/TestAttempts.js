import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ControlPanel from '../../components/ui/ControlPanel';
import Table from '../../components/ui/Table';
import { useStore } from '../../contexts/StoreContext';

export default function TestAttempts() {
    const { courseID, topicID } = useParams();
    const { testStore, userStore, courseStore, topicStore } = useStore();
    const [tableData, setTableData] = useState(null);
    const [title, setTitle] = useState(null);
    const navigate = useNavigate()

    useEffect(() => {
        const fetchTitle = async () => {
            if (topicID) {
                const topic = await topicStore.getTopicByID(topicID);
                setTitle(topic.title);
            } else {
                const course = await courseStore.getCourseByID(courseID);
                setTitle(course.title);
            }
        };

        const fetchUserAttempts = async () => {
            let attemptsData;
            if (topicID) {
                attemptsData = await testStore.getTestResultsByEntityIdAndType(topicID, 'topic');
            } else {
                attemptsData = await testStore.getTestResultsByEntityIdAndType(courseID, 'course');
            }

            const groupedAttempts = {};
            for (const attempt of attemptsData) {
                let user;
                if (!groupedAttempts[attempt.userID]) {
                    user = await userStore.getUserByID(attempt.userID);
                    if (!user) continue;
                    const fullName = `${user.lastname} ${user.firstname} ${user.patronymic || ''}`;

                    groupedAttempts[attempt.userID] = {
                        fullName: fullName,
                        attempts: [],
                        totalScore: 0,
                    };
                }
                groupedAttempts[attempt.userID].attempts.push(attempt);
                groupedAttempts[attempt.userID].totalScore += attempt.score;
            }

            const userAttemptsArray = Object.entries(groupedAttempts).map(([userID, data]) => ({
                userID,
                fullName: data.fullName,
                attemptCount: data.attempts.length,
                averageScore: data.totalScore / data.attempts.length,
            }));

            userAttemptsArray.sort((a, b) => a.fullName.localeCompare(b.fullName));

            const formattedData = userAttemptsArray.map(userAttempt => [
                {
                    content: userAttempt.fullName,
                    link: `${userAttempt.userID}`
                },
                {
                    content: userAttempt.attemptCount,
                    link: `${userAttempt.userID}`
                },
                {
                    content: userAttempt.averageScore.toFixed(2),
                    link: `${userAttempt.userID}`
                }
            ]);

            setTableData(formattedData);
        };

        if ((courseID || topicID) && !title) {
            fetchTitle();
        }

        if ((courseID || topicID) && !tableData) {
            fetchUserAttempts();
        }
    }, [courseID, topicID, testStore, userStore, title]);

    const headers = [
        { title: 'Имя пользователя' },
        { title: 'Количество попыток' },
        { title: 'Средний балл' }
    ];

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-center text-3xl font-semibold">Статистика по {topicID ? 'теме' : 'курсу'}<br />«{title}»</h1>
            <ControlPanel
                back={{
                    tooltipText: "Вернуться к тестам для курса",
                    onClick: () => navigate(`/courses/${courseID}/assessment`)
                }}
            />
            <Table headers={headers} data={tableData} />
        </div>
    );
}