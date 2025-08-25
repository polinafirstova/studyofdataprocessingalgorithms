import { useDrag, useDrop } from "react-dnd";
import getQuestionsSuffix from "../../utils/questionsSuffix";
import TopicItem from "./TopicItem";

export default function DraggableTopic({ topic, index, moveTopic, isEdit, ItemType }) {
    const [, ref] = useDrag({
        type: ItemType.TOPIC,
        item: { index },
    })

    const [, drop] = useDrop({
        accept: ItemType.TOPIC,
        hover(item) {
            if (item.index !== index) {
                moveTopic(item.index, index)
                item.index = index
            }
        },
    })

    const questionsCount = topic.questions?.length || 0;
    const questionsSuffix = getQuestionsSuffix(questionsCount);

    return (
        <div ref={(node) => ref(drop(node))} className='list-disc'>
            <TopicItem
                topic={topic}
                questionsCount={questionsCount}
                questionsSuffix={questionsSuffix}
                isEdit={isEdit}
            />
        </div>
    )
}
