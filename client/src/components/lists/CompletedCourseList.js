import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';
import CourseCard from '../cards/CourseCard';

export default function CompletedCourseList({ completedCourses }) {
    const { courseStore } = useStore();
    const [courseData, setCourseData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const prepareCourseData = async () => {
            const promises = completedCourses.map(async (progressCourse) => {
                const course = await courseStore.getCourseByID(progressCourse.courseID);
                return {
                    ...progressCourse,
                    course,
                };
            });
            const data = await Promise.all(promises);
            setCourseData(data);
        };

        prepareCourseData();
    }, [completedCourses, courseStore]);

    const handleGoToCourse = (courseID) => {
        navigate(`/courses/${courseID}`);
    };

    const handleShowStatistics = (courseID) => {
        navigate(`/courses/${courseID}/statistics`);
    };

    return (
        <>
            {courseData.length > 0 ? (
                <div className="grid grid-cols-3 gap-8">
                    {courseData.map((item) => (
                        <CourseCard
                            key={item.course._id}
                            course={item.course}
                            progress={100}
                            isCompleted={true}
                            onGoToCourse={handleGoToCourse}
                            onShowStatistics={handleShowStatistics}
                        />
                    ))}
                </div>
            ) : (
                <div>Нет завершенных курсов</div>
            )}
        </>
    );
}