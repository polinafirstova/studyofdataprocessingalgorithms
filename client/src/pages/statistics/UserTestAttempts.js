import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ControlPanel from '../../components/ui/ControlPanel';
import Table from '../../components/ui/Table';
import { useStore } from '../../contexts/StoreContext';

export default function UserTestAttempts() {
    const { courseID, topicID, userID } = useParams();
    const { courseStore, topicStore, testStore, userStore } = useStore();
    const [tableData, setTableData] = useState(null);
    const [title, setTitle] = useState('');
    const [fullName, setFullName] = useState('');
    const navigate = useNavigate()

    useEffect(() => {
        const fetchTitleAndAttempts = async () => {
            let titleText = '';
            if (topicID) {
                const topic = await topicStore.getTopicByID(topicID);
                titleText = topic.title;
            } else {
                const course = await courseStore.getCourseByID(courseID);
                titleText = course.title;
            }
            setTitle(titleText);

            const user = await userStore.getUserByID(userID);
            if (user) {
                setFullName(`${user.lastname} ${user.firstname} ${user.patronymic || ''}`);
            }

            let attemptsData;
            if (topicID) {
                attemptsData = await testStore.getTestResultsByEntityIdAndType(topicID, 'topic');
            } else {
                attemptsData = await testStore.getTestResultsByEntityIdAndType(courseID, 'course');
            }

            const userAttempts = attemptsData.filter(attempt => attempt.userID === userID);

            const formattedData = userAttempts.map(attempt => [
                {
                    content: formatDateTime(attempt.date),
                    link: `${attempt._id}`
                },
                {
                    content: attempt.score ? attempt.score : '-',
                    link: `${attempt._id}`
                },
                {
                    content: attempt.status,
                    link: `${attempt._id}`
                }
            ]);

            setTableData(formattedData);
        };

        if (courseID && topicID && (!title || !tableData || !fullName)) {
            fetchTitleAndAttempts();
        }
    }, [courseID, topicID, userID, courseStore, topicStore, testStore, userStore]);

    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    };

    const headers = [{ title: "Дата и время" }, { title: "Результат" }, { title: "Статус" }];

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-center text-3xl font-semibold">
                Попытки пользователя<br />{fullName}<br />по {topicID ? 'теме' : 'курсу'} «{title}»
            </h1>
            <ControlPanel
                back={{
                    tooltipText: `Вернуться к тестам по ${topicID ? 'теме' : 'курсу'}`,
                    onClick: () => navigate(`/courses/${courseID}/assessment/${topicID ? topicID + '/' : ''}attempts`)
                }}
            />
            <Table headers={headers} data={tableData} />
        </div>
    );
}