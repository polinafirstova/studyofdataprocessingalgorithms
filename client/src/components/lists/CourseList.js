import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';
import CourseCard from '../cards/CourseCard';

export default function CourseList({ courses }) {
    const { progressStore, userStore, topicStore } = useStore();
    const [courseProgresses, setCourseProgresses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (userStore.isAuth) {
            const fetchData = async () => {
                const data = await progressStore.getAllCourseProgresses();
                setCourseProgresses(data || []);
            };
            fetchData();
        }
    }, [userStore.isAuth, progressStore]);

    const handleGoToCourse = (courseID) => {
        navigate(`/courses/${courseID}`);
    };

    const handleContinueCourse = async (courseID) => {
        try {
            const topics = await topicStore.getTopicsForCourse(courseID);

            let nextTopic = topics?.find(topic => {
                const topicProgress = progressStore.topicProgresses.find(tp => tp.topicID === topic._id);
                return !topicProgress || !topicProgress.isCompleted;
            });

            if (!nextTopic) {
                nextTopic = topics[topics.length - 1];
            }

            navigate(`/courses/${courseID}/topics/${nextTopic._id}`);
        } catch (error) {
            console.error("Ошибка при получении тем курса:", error);
        }
    };

    return (
        <>
            {courses.length > 0 ? (
                <div className="grid grid-cols-3 gap-8">
                    {courses.map((el) => {
                        const progress = courseProgresses?.find(p => p.courseID === el._id);
                        const hasProgress = progress && progress.score > 0;

                        return (
                            <CourseCard
                                key={el._id}
                                course={el}
                                progress={hasProgress && progress.score}
                                onGoToCourse={handleGoToCourse}
                                onContinue={hasProgress ? handleContinueCourse : undefined}
                                isCompleted={false}
                            />
                        );
                    })}
                </div>
            ) : (
                <div>Нет доступных курсов</div>
            )}
        </>
    );
}