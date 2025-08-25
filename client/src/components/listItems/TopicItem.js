import { TbLock } from "react-icons/tb";
import { Link } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';

export default function TopicItem({ topic, questionsCount, questionsSuffix, isEdit, progress }) {
    const rootStore = useStore();
    const isTeacherOrAdmin = rootStore.userStore.isTeacher || rootStore.userStore.isAdmin
    const canAccessTopic = isTeacherOrAdmin || progress

    const topicLink = canAccessTopic
        ? `${isEdit ?
            (`/courses/${topic.courseID}/topics/${topic._id}/edit`) :
            (`/courses/${topic.courseID}/topics/${topic._id}`)}`
        : null;

    return (
        <div>
            {rootStore.userStore.isAuth ?
                topicLink ? (
                    <Link to={topicLink} className='book-link-another-page'>
                        <li key={topic} className='list-disc'>
                            <div className='flex flex-row justify-between'>
                                <div>{topic.title} </div>
                                {(rootStore.userStore.isTeacher || rootStore.userStore.isAdmin) &&
                                    <div className="text-primary-800">({questionsCount} {questionsSuffix})</div>
                                }
                            </div>
                        </li>
                    </Link>
                ) : (
                    <li key={topic} className='list-disc'>
                        <div className='flex flex-row justify-between'>
                            <div>{topic.title} </div>
                            {(rootStore.userStore.isTeacher || rootStore.userStore.isAdmin) ?
                                <div className="text-primary-800">({questionsCount} {questionsSuffix})</div> :
                                <TbLock className="" />
                            }
                        </div>
                    </li>
                ) :
                <li className="list-disc">{topic.title}</li>
            }
        </div>
    )
}