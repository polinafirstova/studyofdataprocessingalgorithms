import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import Table from '../../components/ui/Table';
import { useStore } from '../../contexts/StoreContext';

export default function StudentCourseStatistics() {
    const { courseID } = useParams();
    const { userStore, courseStore, topicStore, progressStore } = useStore();
    const [course, setCourse] = useState(null);
    const [tableData, setTableData] = useState(null);

    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                const courseData = await courseStore.getCourseByID(courseID);
                setCourse(courseData);
            } catch (error) {
                console.error("Ошибка при загрузке данных о курсе:", error);
            }
        };

        if (courseID && !course) {
            fetchCourseData();
        }
    }, [courseID, courseStore]);

    useEffect(() => {
        const fetchTestResults = async () => {
            if (!course) return;

            try {
                const topics = await topicStore.getTopicsForCourse(courseID);

                const topicSummaries = await Promise.all(
                    topics.map(async (topic) => {
                        const testProgress = await progressStore.getTestProgressByTopicID(topic._id);
                        const totalAttempts = testProgress?.length || 0;
                        const averageScore = testProgress?.length > 0
                            ? (testProgress?.reduce((sum, result) => sum + result.score, 0) / testProgress.length).toFixed(2)
                            : '-';
                        return {
                            name: `Тест по теме «${topic.title}»`,
                            attempts: totalAttempts,
                            score: averageScore,
                            link: `/courses/${courseID}/topics/${topic._id}/tests`
                        };
                    })
                );

                const courseTestProgress = await progressStore.getTestProgressByCourseID(courseID);
                const courseTotalAttempts = courseTestProgress?.length || 0;
                const courseAverageScore = courseTestProgress?.length > 0
                    ? (courseTestProgress?.reduce((sum, result) => sum + result.score, 0) / courseTestProgress.length).toFixed(2)
                    : '-';

                const courseTitle = course?.title || 'Неизвестный курс';

                const courseSummary = {
                    name: `Тест по курсу «${courseTitle}»`,
                    attempts: courseTotalAttempts,
                    score: courseAverageScore,
                    link: `/courses/${courseID}/tests`
                };

                const combinedData = [...topicSummaries, courseSummary].map(item => [
                    { content: item.name, link: item.link },
                    { content: item.attempts, link: item.link },
                    { content: item.score, link: item.link }
                ]);

                setTableData(combinedData);
            } catch (error) {
                console.error("Ошибка при загрузке данных о тестах:", error);
            }
        };

        if (courseID && !tableData) {
            fetchTestResults();
        }
    }, [courseID, course, courseStore, topicStore, progressStore, userStore]);

    if (!userStore.isAuth && !userStore.isStudent) {
        return <Navigate to={`/courses/${courseID}`} />;
    }

    if (!course) {
        return <p>Курс не найден</p>;
    }

    const headers = [
        { title: 'Название теста', width: '2/5' },
        { title: 'Количество попыток', width: '1/5' },
        { title: 'Средний балл', width: '1/5' }
    ];

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-center text-3xl font-semibold">Ваши результаты по курсу<br />«{course.title}»</h1>
            <Table headers={headers} data={tableData} />
        </div>
    );
}