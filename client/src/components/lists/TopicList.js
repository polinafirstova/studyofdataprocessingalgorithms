import { useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Link } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';
import getQuestionsSuffix from '../../utils/questionsSuffix';
import DraggableTopic from '../listItems/DraggableTopic';
import TopicItem from '../listItems/TopicItem';

const ItemType = {
    TOPIC: 'topic',
};

export default function TopicList({ courseID, topics, setTopics, setNewOrder, isEdit }) {
    const rootStore = useStore();

    useEffect(() => {
        if (rootStore.userStore.isAuth) {
            rootStore.progressStore.getAllTopicProgresses();
        }
    }, [rootStore.userStore.isAuth, rootStore.progressStore]);

    function moveTopic(fromIndex, toIndex) {
        const reorderedTopics = Array.from(topics)
        const [movedTopic] = reorderedTopics.splice(fromIndex, 1)
        reorderedTopics.splice(toIndex, 0, movedTopic)
        setTopics(reorderedTopics)
        onSaveOrder(reorderedTopics)
    }

    function onSaveOrder(newArr) {
        setNewOrder(newArr.map((el, i) => ({ ...el, order: i + 1 })))
    }

    return (
        <DndProvider backend={HTML5Backend}>
            <ul className="flex flex-col gap-4 pl-4 list-disc">
                {rootStore.userStore.isAuth ?
                    <Link to={`/courses/${courseID}/topics`}>
                        <h2>Темы курса:</h2>
                    </Link> :
                    <h2>Темы курса:</h2>
                }
                {topics?.length > 0 ? (
                    topics.map((topic, index) => {
                        const progress = rootStore.progressStore.topicProgresses.find(p => p.topicID === topic._id);
                        return (
                            <div key={topic._id}>
                                {isEdit ?
                                    <DraggableTopic
                                        topic={topic}
                                        index={index}
                                        moveTopic={moveTopic}
                                        ItemType={ItemType}
                                        isEdit={isEdit}
                                    /> :
                                    <TopicItem
                                        topic={topic}
                                        progress={progress}
                                        questionsCount={topic.questions?.length || 0}
                                        questionsSuffix={getQuestionsSuffix(topic.questions?.length || 0)}
                                        isEdit={isEdit}
                                    />
                                }
                            </div>
                        )
                    })
                ) : (
                    <div>Нет тем</div>
                )}
            </ul>
        </DndProvider>
    )
}