import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/buttons/Button';
import QuestionResultList from '../../components/lists/QuestionResultList';
import TestSummary from '../../components/summaries/TestSummary';
import ControlPanel from '../../components/ui/ControlPanel';
import { useStore } from '../../contexts/StoreContext';

export default function TeacherTestResult() {
    const { courseID, topicID, userID, testResultID } = useParams();
    const { testStore } = useStore();
    const navigate = useNavigate()
    const [testResult, setTestResult] = useState(null);
    const [editingQuestionID, setEditingQuestionID] = useState(null);
    const [editedScores, setEditedScores] = useState({});
    const [editedComments, setEditedComments] = useState({});

    const testType = topicID ? 'topic' : 'course';
    const testLandingRoute = testType === 'topic' ? `/courses/${courseID}/assessment/${topicID}/attempts/${userID}` : `/courses/${courseID}/assessment/attempts/${userID}`;

    useEffect(() => {
        async function fetchTestResult() {
            try {
                const result = await testStore.getTestResultByID(testResultID);
                setTestResult(result);
                const initialScores = {};
                const initialComments = {};
                result.userAnswers.forEach(answer => {
                    initialScores[answer.questionID] = answer.score;
                    initialComments[answer.questionID] = answer.comment || '';
                });
                setEditedScores(initialScores);
                setEditedComments(initialComments);
            } catch (error) {
                console.error("Error fetching test result:", error);
            }
        }

        if (testResultID && !testResult) {
            fetchTestResult();
        }
    }, [testResultID, testStore]);

    const handleScoreChange = (questionID, newScore) => {
        setEditedScores(prevScores => ({
            ...prevScores,
            [questionID]: parseFloat(newScore)
        }));
    };

    const handleCommentChange = (questionID, newComment) => {
        console.log(newComment)
        setEditedComments(prevComments => ({
            ...prevComments,
            [questionID]: newComment
        }));
    };

    const handleSaveClick = async () => {
        try {
            console.log(editedScores, editedComments)
            await testStore.updateQuestionScores(testResultID, editedScores, editedComments);
            setTestResult(prevResult => {
                const updatedUserAnswers = prevResult.userAnswers.map(answer => {
                    return {
                        ...answer,
                        score: editedScores[answer.questionID],
                        comment: editedComments[answer.questionID]
                    };
                });
                return { ...prevResult, userAnswers: updatedUserAnswers };
            });
            setEditingQuestionID(null);
        } catch (error) {
            console.error("Error updating test result:", error);
        }
    };

    const handleEditClick = (questionID) => {
        setEditingQuestionID(editingQuestionID === questionID ? null : questionID);
    };

    return (
        <>
            {testResult && (
                <div className="flex flex-col gap-8">
                    <h1 className="text-3xl font-semibold text-center">Результаты теста</h1>
                    <ControlPanel
                        back={{
                            tooltipText: "Вернуться к попыткам",
                            onClick: () =>
                                navigate(`/courses/${courseID}/assessment/${topicID ? topicID + '/' : ''}attempts/${userID}`)
                        }}
                    />
                    <TestSummary testResult={testResult} />
                    <QuestionResultList
                        testResult={testResult}
                        editingQuestionID={editingQuestionID}
                        editedScores={editedScores}
                        editedComments={editedComments}
                        handleEditClick={handleEditClick}
                        handleScoreChange={handleScoreChange}
                        handleCommentChange={handleCommentChange}
                        onSave={handleSaveClick}
                    />
                    <Link className={`self-center`} to={testLandingRoute}>
                        <Button className={`self-center`}>Завершить просмотр</Button>
                    </Link>
                </div>
            )}
        </>
    );
}