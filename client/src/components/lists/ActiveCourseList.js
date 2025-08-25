import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';
import CourseCard from '../cards/CourseCard';

export default function ActiveCourseList({ activeCourses }) {
    const { topicStore, progressStore, courseStore } = useStore();
    const [courseData, setCourseData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const prepareCourseData = async () => {
            const promises = activeCourses.map(async (progressCourse) => {
                const course = await courseStore.getCourseByID(progressCourse.courseID);
                const topics = await topicStore.getTopicsForCourse(progressCourse.courseID);
                return {
                    ...progressCourse,
                    course,
                    topics,
                };
            });
            const data = await Promise.all(promises);
            setCourseData(data);
        };

        prepareCourseData();
    }, [activeCourses, progressStore, topicStore, courseStore]);

    const handleContinueCourse = (courseID, topics) => {
        let nextTopic = topics?.find(topic => {
            const topicProgress = progressStore.topicProgresses.find(tp => tp.topicID === topic._id);
            return !topicProgress || !topicProgress.isCompleted;
        });

        if (!nextTopic) {
            nextTopic = topics[topics.length - 1];
        }

        navigate(`/courses/${courseID}/topics/${nextTopic._id}`);
    };

    const handleGoToCourse = (courseID) => {
        navigate(`/courses/${courseID}`);
    };

    return (
        <>
            {courseData.length > 0 ? (
                <div className="grid grid-cols-3 gap-8">
                    {courseData.map((item) => (
                        <CourseCard
                            key={item._id}
                            course={item.course}
                            progress={item.score}
                            onContinue={() => handleContinueCourse(item.course._id, item.topics)}
                            onGoToCourse={handleGoToCourse}
                            isCompleted={false}
                        />
                    ))}
                </div>
            ) : (
                <div>Нет активных курсов</div>
            )}
        </>
    );
}