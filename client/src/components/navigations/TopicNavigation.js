import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/buttons/Button';
import { useStore } from '../../contexts/StoreContext';

export default function TopicNavigation({
    isLastTopic,
    courseTestConfig,
    courseProgress,
    nextTopicAvailable,
    isTeacherOrAdmin,
    testConfig,
}) {
    const { courseID, topicID } = useParams();
    const { courseStore } = useStore();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [previousTopic, setPreviousTopic] = useState(null);
    const [nextTopic, setNextTopic] = useState(null);

    useEffect(() => {
        async function fetchCourse() {
            try {
                const response = await courseStore.getCourseByID(courseID);
                setCourse(response);

                // Determine previous and next topics
                if (response?.topics) {
                    const currentTopicIndex = response.topics.findIndex(t => t.topicID === topicID);
                    setPreviousTopic(currentTopicIndex > 0 ? response.topics[currentTopicIndex - 1].topicID : null);
                    setNextTopic(currentTopicIndex < (response.topics.length - 1) ? response.topics[currentTopicIndex + 1].topicID : null);
                }

            } catch (error) {
                console.error('Ошибка при загрузке курса:', error);
            }
        }

        if (courseID) {
            fetchCourse();
        }
    }, [courseID, topicID, courseStore]);

    const handleNextTopic = () => {
        if (nextTopic) {
            navigate(`/courses/${courseID}/topics/${nextTopic}`);
        } else if (isLastTopic) {
            if (courseTestConfig) {
                navigate(`/courses/${courseID}/tests`);
            } else {
                navigate(`/courses/${courseID}`);
            }
        }
    };

    const handlePreviousTopic = () => {
        if (previousTopic) {
            navigate(`/courses/${courseID}/topics/${previousTopic}`);
        }
    };

    return (
        <div className="flex justify-between">
            <Button
                className={`${!previousTopic && 'opacity-0 cursor-default'}`}
                onClick={handlePreviousTopic}
                disabled={!previousTopic}
            >
                К предыдущей теме
            </Button>
            {testConfig && (
                <Button
                    onClick={() => {
                        navigate(`/courses/${courseID}/topics/${topicID}/tests`);
                    }}
                >
                    Тест по теме
                </Button>
            )}
            {isLastTopic && courseTestConfig && (
                <Button onClick={() => navigate(`/courses/${courseID}/tests`)}>
                    Перейти к тесту по курсу
                </Button>
            )}
            {isLastTopic && courseProgress?.isCompleted ? (
                <Button
                    className={`${(!nextTopicAvailable) && 'opacity-0 cursor-default'}`}
                    onClick={() => navigate(`/courses/${courseID}`)}>
                    Завершить курс
                </Button>
            ) : (
                <Button
                    className={`${(!nextTopic || (!isTeacherOrAdmin && !nextTopicAvailable)) && 'opacity-0 cursor-default'}`}
                    onClick={handleNextTopic}
                    disabled={!nextTopic || (!isTeacherOrAdmin && !nextTopicAvailable)}
                >
                    К следующей теме
                </Button>
            )}
        </div>
    );
}