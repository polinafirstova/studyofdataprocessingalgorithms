import $api from "../http";

export default class QuestionService {
    static async generateQuestionsForTopic(topicID, singleChoiceCount, multipleChoiceCount, openEndedCount) {
        return $api.post(`/topics/${topicID}/generate-questions`, {
            singleChoiceCount,
            multipleChoiceCount,
            openEndedCount,
        });
    }

    static async createQuestion(topicID, questionData) {
        return $api.post(`/questions`, {
            topicID,
            text: questionData.text,
            options: questionData.options,
            questionType: questionData.questionType
        });
    }

    static async updateQuestion(questionID, question) {
        return $api.put(`/questions/${questionID}`, question);
    }

    static async deleteQuestion(questionID) {
        return $api.delete(`/questions/${questionID}`);
    }

    static async getQuestionsForTopic(topicID) {
        return $api.get(`/topics/${topicID}/questions`);
    }

    static async getQuestionByID(questionID) {
        return $api.get(`/questions/${questionID}`);
    }
}