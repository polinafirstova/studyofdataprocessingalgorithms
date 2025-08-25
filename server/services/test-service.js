const TestModel = require('../models/test-model');
const TopicModel = require('../models/topic-model');
const TestResultModel = require('../models/test-result-model')
const QuestionModel = require('../models/question-model');
const TestConfigTopicModel = require('../models/test-config-topic-model');
const TestConfigCourseModel = require('../models/test-config-course-model');
const QuestionService = require('./question-service')
const ProgressService = require('./progress-service')
const ApiError = require('../exceptions/api-error');

class TestService {
    async createTest(entityID, testType, userID) {
        try {
            let testConfig;
            if (testType === 'topic') {
                testConfig = await TestConfigTopicModel.findOne({ topicID: entityID });
            } else if (testType === 'course') {
                testConfig = await TestConfigCourseModel.findOne({ courseID: entityID });
            } else {
                throw ApiError.BadRequest('Invalid testType');
            }

            if (!testConfig) {
                throw ApiError.NotFound(`TestConfig not found for ${testType} with ID ${entityID}`);
            }

            const questions = await this.generateQuestions(testConfig, testType, entityID);

            const test = await TestModel.create({
                testType,
                entityID,
                questions: questions.map(q => q._id),
                testConfigID: testConfig._id,
            });

            const testResult = await TestResultModel.create({
                testID: test._id,
                userID: userID,
                status: 'in progress'
            });

            return test;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при создании Test");
        }
    }

    async generateQuestions(testConfig, testType, entityID) {
        let questions = [];

        if (testType === 'topic') {
            questions = await this.generateQuestionsForTopic(testConfig, entityID);
        } else if (testType === 'course') {
            questions = await this.generateQuestionsForCourse(testConfig, entityID);
        }

        return questions;
    }

    async generateQuestionsForTopic(testConfig, topicID) {
        const { questionTypeDistribution } = testConfig;
        const totalQuestions = testConfig.totalQuestions;

        console.log(`generateQuestionsForTopic called with topicID: ${topicID} and totalQuestions: ${totalQuestions}`);

        let availableQuestions = await QuestionModel.find({ topicID: topicID });
        this.shuffleArray(availableQuestions);
        const questionsByType = {
            "single-choice": availableQuestions.filter(q => q.questionType === 'single-choice'),
            "multiple-choice": availableQuestions.filter(q => q.questionType === 'multiple-choice'),
            "open-ended": availableQuestions.filter(q => q.questionType === 'open-ended')
        };

        let selectedQuestions = [];
        let remainingQuestions = totalQuestions;

        const selectQuestionsOfType = (questionType, min, max) => {
            const available = questionsByType[questionType];
            const numToSelect = Math.min(Math.max(min, totalQuestions * 0.3), max, remainingQuestions, available.length);
            const selected = available.slice(0, numToSelect);
            selectedQuestions.push(...selected);
            remainingQuestions -= selected.length;
            console.log(`   - Selected ${selected.length} ${questionType} questions`);
        };

        selectQuestionsOfType('single-choice', questionTypeDistribution['single-choice']?.min || 0, questionTypeDistribution['single-choice']?.max || Infinity);
        selectQuestionsOfType('multiple-choice', questionTypeDistribution['multiple-choice']?.min || 0, questionTypeDistribution['multiple-choice']?.max || Infinity);
        selectQuestionsOfType('open-ended', questionTypeDistribution['open-ended']?.min || 0, questionTypeDistribution['open-ended']?.max || Infinity);

        this.shuffleArray(selectedQuestions);

        console.log(`Final selectedQuestions count: ${selectedQuestions.length}`);
        console.log("Selected questions:", selectedQuestions.map(q => ({ questionId: q._id, topicId: q.topicID, type: q.questionType })));

        return selectedQuestions;
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    async generateQuestionsForCourse(testConfig, courseID) {
        const { topicInclusions, questionTypeDistribution, totalQuestions } = testConfig;

        const topics = await TopicModel.find({ courseID: courseID });

        const includedTopics = topicInclusions
            .filter(ti => {
                const topic = topics.find(t => t._id.toString() === ti.topicID.toString());
                return topic && ti.include;
            })
            .map(ti => ti.topicID);

        const questionsByTopicAndType = {};
        for (const topicID of includedTopics) {
            const questions = await QuestionModel.find({ topicID: topicID });
            this.shuffleArray(questions);
            questionsByTopicAndType[topicID] = {
                "single-choice": questions.filter(q => q.questionType === 'single-choice'),
                "multiple-choice": questions.filter(q => q.questionType === 'multiple-choice'),
                "open-ended": questions.filter(q => q.questionType === 'open-ended')
            };
        }

        let selectedQuestions = [];
        let remainingQuestions = totalQuestions;

        for (const topicID of includedTopics) {
            const topic = questionsByTopicAndType[topicID];
            if (!topic) continue;

            const types = ["single-choice", "multiple-choice", "open-ended"];
            for (const type of types) {
                if (topic[type].length > 0 && remainingQuestions > 0) {
                    const question = topic[type].shift();
                    selectedQuestions.push(question);
                    remainingQuestions--;
                }
            }
        }

        let remainingAvailableQuestions = [];
        for (const topicID of includedTopics) {
            const topic = questionsByTopicAndType[topicID];
            if (!topic) continue;

            for (const type of ["single-choice", "multiple-choice", "open-ended"]) {
                remainingAvailableQuestions.push(...topic[type]);
            }
        }
        this.shuffleArray(remainingAvailableQuestions);

        selectedQuestions.push(...remainingAvailableQuestions.slice(0, remainingQuestions));

        const minSingleChoice = questionTypeDistribution['single-choice']?.min || 0;
        const maxSingleChoice = questionTypeDistribution['single-choice']?.max || Infinity;
        const minMultipleChoice = questionTypeDistribution['multiple-choice']?.min || 0;
        const maxMultipleChoice = questionTypeDistribution['multiple-choice']?.max || Infinity;
        const minOpenEnded = questionTypeDistribution['open-ended']?.min || 0;
        const maxOpenEnded = questionTypeDistribution['open-ended']?.max || Infinity;

        let singleChoiceCount = selectedQuestions.filter(q => q.questionType === 'single-choice').length;
        let multipleChoiceCount = selectedQuestions.filter(q => q.questionType === 'multiple-choice').length;
        let openEndedCount = selectedQuestions.filter(q => q.questionType === 'open-ended').length;

        const correctQuestionTypes = () => {
            singleChoiceCount = selectedQuestions.filter(q => q.questionType === 'single-choice').length;
            multipleChoiceCount = selectedQuestions.filter(q => q.questionType === 'multiple-choice').length;
            openEndedCount = selectedQuestions.filter(q => q.questionType === 'open-ended').length;
        }

        const fillType = (type, min, available) => {
            let count = selectedQuestions.filter(q => q.questionType === type).length;
            while (count < min && available.length > 0) {
                const question = available.shift();
                selectedQuestions.push(question);
                count++;
                correctQuestionTypes();
            }
        }

        const removeType = (type, max) => {
            let count = selectedQuestions.filter(q => q.questionType === type).length;
            while (count > max) {
                const index = selectedQuestions.findIndex(q => q.questionType === type);
                if (index !== -1) {
                    selectedQuestions.splice(index, 1);
                    count--;
                    correctQuestionTypes();
                } else {
                    break;
                }
            }
        }

        const allAvailableQuestions = [];

        for (const topicID of includedTopics) {
            const topic = questionsByTopicAndType[topicID];
            if (!topic) continue;

            for (const type of ["single-choice", "multiple-choice", "open-ended"]) {
                allAvailableQuestions.push(...topic[type]);
            }
        }
        this.shuffleArray(allAvailableQuestions);

        fillType('single-choice', minSingleChoice, allAvailableQuestions);
        removeType('single-choice', maxSingleChoice);

        fillType('multiple-choice', minMultipleChoice, allAvailableQuestions);
        removeType('multiple-choice', maxMultipleChoice);

        fillType('open-ended', minOpenEnded, allAvailableQuestions);
        removeType('open-ended', maxOpenEnded);

        this.shuffleArray(selectedQuestions);

        return selectedQuestions;
    }

    async getTestByID(testID) {
        try {
            const test = await TestModel.findById(testID).populate('questions');
            if (!test) {
                throw ApiError.NotFound(`Test с ID ${testID} не найден`);
            }
            return test;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при получении Test");
        }
    }

    async getTestResultByTestID(testID) {
        try {
            const answers = await TestResultModel.findOne({ testID });
            if (!answers) {
                throw ApiError.NotFound(`answers с ID ${testID} не найден`);
            }
            return answers;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при получении answers");
        }
    }

    async updateTestResult(testID, answers) {
        const testResult = await TestResultModel.findOne({ testID });
        if (!testResult) {
            throw new Error('TestResult not found');
        }

        const userAnswers = Object.entries(answers).map(([questionID, answer]) => ({
            questionID: questionID,
            answer: answer,
            score: null,
            comment: null
        }));

        testResult.userAnswers = userAnswers;
        await testResult.save();
    }

    async checkTest(testID, userID, answers) {
        const test = await TestModel.findById(testID).populate('questions');

        if (!test) {
            throw new Error('Test not found');
        }

        const testResult = await TestResultModel.findOne({
            testID: testID,
            userID: userID,
            status: 'in progress'
        });

        if (!testResult) {
            throw new Error('TestResult not found or already completed');
        }

        let totalScore = 0;
        const userAnswers = []

        const answersRe = Object.entries(answers).map(([questionID, answer]) => ({
            questionID: questionID,
            answer: answer
        }));

        for (let i = 0; i < test.questions.length; i++) {
            const question = test.questions[i];
            const userAnswer = answersRe.find(ans => ans.questionID.toString() === question._id.toString());

            let result;
            if (!userAnswer) {
                result = 0;
            } else if (question.questionType === 'single-choice') {
                result = QuestionService.evaluateSingleChoiceQuestion(question, userAnswer.answer);
            } else if (question.questionType === 'multiple-choice') {
                result = QuestionService.evaluateMultipleChoiceQuestion(question, userAnswer.answer);
            } else if (question.questionType === 'open-ended') {
                result = await QuestionService.evaluateOpenEndedQuestion(question, userAnswer.answer);
            }

            const score = typeof result === 'number' ? result : result.score;
            const comment = typeof result === 'number' ? null : result.comment;

            totalScore += score;
            userAnswers.push({
                questionID: question._id,
                answer: userAnswer.answer,
                score: score,
                comment: comment
            });
        }

        const finalScore = (totalScore / test.questions.length) * 100;

        testResult.status = 'completed';
        testResult.score = parseFloat(finalScore.toFixed(2));;
        testResult.userAnswers = userAnswers;
        await testResult.save();

        if (test.testType === 'topic') {
            await ProgressService.recalculateTopicProgress(userID, test.entityID);
        } else if (test.testType === 'course') {
            await ProgressService.recalculateCourseProgress(userID, test.entityID);
        }

        return {
            score: finalScore,
            userAnswers: userAnswers
        };
    }

    async getTestResultByID(testResultID) {
        try {
            const testResult = await TestResultModel.findById(testResultID);
            if (!testResult) {
                throw new Error('Результат теста не найден');
            }
            return testResult;
        } catch (e) {
            console.error(e);
            throw new Error('Ошибка при получении результата теста');
        }
    }

    async getTestResultsByEntityIdAndType(entityID, testType) {
        if (!entityID || !testType) {
            throw new Error('Не указаны entityID или testType');
        }
        console.log(entityID, testType)
        const tests = await TestModel.find({ entityID, testType });
        console.log(tests)
        if (!tests || tests.length === 0) {
            return [];
        }
        const testResults = await TestResultModel.find({ testID: { $in: tests.map(t => t._id) } });
        console.log(testResults)
        return testResults;
    }

    async updateQuestionScores(testResultID, editedScores, editedComments) {
        try {
            const testResult = await TestResultModel.findById(testResultID);
            if (!testResult) {
                throw new Error('TestResult not found');
            }

            testResult.userAnswers.forEach(answer => {
                const questionID = answer.questionID.toString();
                if (editedScores[questionID] !== undefined) {
                    answer.score = editedScores[questionID];
                }
                if (editedComments[questionID] !== undefined) {
                    answer.comment = editedComments[questionID];
                }
            });

            let totalScore = 0;
            testResult.userAnswers.forEach(answer => {
                totalScore += answer.score || 0;
            });
            const test = await TestModel.findById(testResult.testID);
            const finalScore = (totalScore / test.questions.length) * 100;
            testResult.score = parseFloat(finalScore.toFixed(2));

            await testResult.save();

            return testResult;
        } catch (e) {
            console.error(e);
            throw new Error('Ошибка при обновлении оценок за вопросы');
        }
    }
}

module.exports = new TestService();