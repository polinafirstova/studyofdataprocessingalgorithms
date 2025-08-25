import {
    VscEdit
} from "react-icons/vsc";
import { useStore } from "../../contexts/StoreContext";
import NumberField from "../forms/fields/NumberField";
import QuestionResultItem from '../listItems/QuestionResultItem';

export default function QuestionResultList({
    testResult,
    editingQuestionID,
    editedScores,
    handleEditClick,
    handleScoreChange,
    handleCommentChange,
    onSave
}) {
    const rootStore = useStore()

    return (
        <div className="flex flex-col gap-4">
            {testResult.userAnswers.map((userAnswer, index) => {
                const isEditing = editingQuestionID === userAnswer.questionID;
                return (
                    <div key={userAnswer.questionID} id={`question-${index}`}
                        className="border-b border-secondary pb-4 last:border-b-0 flex flex-col gap-2">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold">Вопрос {index + 1}:</span>
                            <div className="flex items-center gap-2">
                                {!isEditing && (
                                    <span>Баллы: {userAnswer?.score || 0}</span>
                                )}
                                {(rootStore.userStore.isTeacher || rootStore.userStore.isAdmin) &&
                                    <button onClick={() => handleEditClick(userAnswer.questionID)} className="text-primary">
                                        <VscEdit size={20} />
                                    </button>
                                }
                            </div>
                        </div>
                        {isEditing && (
                            <NumberField
                                id={`score-${userAnswer.questionID}`}
                                label="Баллы"
                                value={editedScores[userAnswer.questionID]}
                                setValue={(value) => handleScoreChange(userAnswer.questionID, value)}
                                className="w-full"
                                min={0}
                                max={1}
                                step={0.25}
                            />
                        )}
                        <QuestionResultItem
                            userAnswer={userAnswer}
                            isEditing={isEditing}
                            onSave={onSave}
                            handleCommentChange={handleCommentChange}
                        />
                    </div>
                )
            })}
        </div>
    );
}