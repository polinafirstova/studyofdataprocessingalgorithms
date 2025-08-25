import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import TestConfigCourseForm from '../../components/forms/TestConfigCourseForm';
import ControlPanel from '../../components/ui/ControlPanel';
import Table from '../../components/ui/Table';
import { useStore } from '../../contexts/StoreContext';

export default function CourseAssessment() {
    const { courseID } = useParams();
    const { userStore, courseStore, testConfigCourseStore, topicStore, testStore } = useStore();
    const [course, setCourse] = useState(null);
    const [showConfigForm, setShowConfigForm] = useState(false);
    const [confirmDeleteActive, setConfirmDeleteActive] = useState(false);
    const [tableData, setTableData] = useState(null);
    const navigate = useNavigate()

    useEffect(() => {
        const fetchCourseAndConfig = async () => {
            const courseData = await courseStore.getCourseByID(courseID);
            setCourse(courseData);
            await testConfigCourseStore.getTestConfigCourse(courseID);
        };

        const fetchTestSummaries = async () => {
            const topics = await topicStore.getTopicsForCourse(courseID);

            const topicSummaries = await Promise.all(
                topics.map(async (topic) => {
                    const testResults = await testStore.getTestResultsByEntityIdAndType(topic._id, 'topic');
                    const totalAttempts = testResults?.length || 0;
                    const averageScore = testResults?.length > 0
                        ? (testResults?.reduce((sum, result) => sum + result.score, 0) / testResults.length).toFixed(2)
                        : '-';
                    return {
                        name: `Тест по теме «${topic.title}»`,
                        attempts: totalAttempts,
                        score: averageScore,
                        link: `${topic._id}/attempts`
                    };
                })
            );

            const courseTestResults = await testStore.getTestResultsByEntityIdAndType(courseID, 'course');
            const courseTotalAttempts = courseTestResults?.length || 0;
            const courseAverageScore = courseTestResults?.length > 0
                ? (courseTestResults?.reduce((sum, result) => sum + result.score, 0) / courseTestResults.length).toFixed(2)
                : '-';
            console.log(course)
            const courseSummary = {
                name: `Тест по курсу «${course?.title}»`,
                attempts: courseTotalAttempts,
                score: courseAverageScore,
                link: `attempts`
            };

            const combinedData = [...topicSummaries, courseSummary].map(item => [
                { content: item.name, link: item.link },
                { content: item.attempts, link: item.link },
                { content: item.score, link: item.link }
            ]);

            setTableData(combinedData);
        };

        if (courseID && !course) {
            fetchCourseAndConfig();
        }

        if (courseID && !tableData) {
            fetchTestSummaries();
        }

    }, [courseID, courseStore, testConfigCourseStore, topicStore, testStore, course]);

    const handleSave = async (newConfig) => {
        try {
            if (testConfigCourseStore.testConfigCourse) {
                await testConfigCourseStore.updateTestConfigCourse(course._id, testConfigCourseStore.testConfigCourse._id, newConfig);
            } else {
                await testConfigCourseStore.createTestConfigCourse(course._id, newConfig);
            }
            setShowConfigForm(false)
        } catch (e) {
            console.error(e);
        }
    }

    const handleDelete = async () => {
        try {
            await testConfigCourseStore.deleteTestConfigCourse(course._id, testConfigCourseStore.testConfigCourse._id);
            setConfirmDeleteActive(false);
        } catch (e) {
            console.error("Ошибка при удалении конфигурации:", e);
        } finally {
            setConfirmDeleteActive(false);
            setShowConfigForm(false)
        }
    }

    if (!userStore.isAuth && (!userStore.isAdmin || !userStore.isTeacher)) {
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
            <h1 className="text-center text-3xl font-semibold">Тесты для курса<br />«{course.title}»</h1>
            {!testConfigCourseStore.testConfigCourse && (
                <p className='text-error'>Тест для этого курса не настроен</p>
            )}
            <ControlPanel
                back={{ tooltipText: "Вернуться к курсу", onClick: () => navigate(`/courses/${courseID}`) }}
                settings={!showConfigForm ? {
                    tooltipText: `${!testConfigCourseStore.testConfigCourse ?
                        'Создать конфигурацию теста' :
                        'Показать настройки теста'}`,
                    onClick: () => setShowConfigForm(!showConfigForm)
                } : null}
                closeItem={showConfigForm ? {
                    tooltipText: `${showConfigForm && 'Скрыть настройки теста'}`,
                    onClick: () => setShowConfigForm(!showConfigForm)
                } : null}
            />
            {showConfigForm && (
                <TestConfigCourseForm
                    course={course}
                    confirmDeleteActive={confirmDeleteActive}
                    setConfirmDeleteActive={setConfirmDeleteActive}
                    onSave={handleSave}
                    onDelete={handleDelete}
                />
            )}
            <Table headers={headers} data={tableData} />
        </div>
    )
}