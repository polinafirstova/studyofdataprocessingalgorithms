// src/controllers/question-controller.js
const QuestionService = require('../services/question-service');
const ApiError = require('../exceptions/api-error');

class QuestionController {

    async generateQuestions(req, res, next) {
        try {
            const { topicID } = req.params;
            const { singleChoiceCount, multipleChoiceCount, openEndedCount } = req.body;

            const generatedQuestions = await QuestionService.generateQuestionsForTopic(
                topicID,
                singleChoiceCount,
                multipleChoiceCount,
                openEndedCount
            );

            return res.json({ message: 'Вопросы успешно созданы', questions: generatedQuestions });
        } catch (error) {
            next(error);
        }
    }

    async createQuestion(req, res, next) {
        try {
            const { topicID, text, options, questionType } = req.body;

            const createdQuestion = await QuestionService.createQuestion(topicID, text, options, questionType);

            return res.json({ message: 'Вопрос успешно создан', question: createdQuestion });
        } catch (error) {
            next(error);
        }
    }

    async updateQuestion(req, res, next) {
        try {
            const { questionID } = req.params;
            const { text, options, questionType } = req.body;
            const updatedQuestion = await QuestionService.updateQuestion(questionID, text, options, questionType);

            return res.json({ message: 'Вопрос успешно обновлен', question: updatedQuestion });
        } catch (error) {
            next(error);
        }
    }

    async deleteQuestion(req, res, next) {
        try {
            const { questionID } = req.params;

            const deletedQuestion = await QuestionService.deleteQuestion(questionID);

            return res.json({ message: 'Вопрос успешно удален', question: deletedQuestion });
        } catch (error) {
            next(error);
        }
    }

    async getQuestionsForTopic(req, res, next) {
        try {
            const { topicID } = req.params;
            const questions = await QuestionService.getQuestionsForTopic(topicID);
            return res.json(questions);
        } catch (e) {
            next(e);
        }
    }

    async getQuestionByID(req, res, next) {
        try {
            const { questionID } = req.params;
            const question = await QuestionService.getQuestionByID(questionID);
            return res.json(question);
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new QuestionController();