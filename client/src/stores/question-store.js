import { makeAutoObservable } from 'mobx';
import QuestionService from "../services/question-service";

export default class QuestionStore {
    question = {};
    questions = []
    isLoading = false

    constructor() {
        makeAutoObservable(this);
    }

    setQuestion(question) {
        this.question = question;
    }

    setQuestions(questions) {
        this.questions = questions;
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    async generateQuestionsForTopic(topicID, singleChoiceCount, multipleChoiceCount, openEndedCount) {
        // this.setLoading(true)
        try {
            const response = await QuestionService.generateQuestionsForTopic(topicID, singleChoiceCount, multipleChoiceCount, openEndedCount);
            this.questions = await this.getQuestionsForTopic(topicID);
            return response.status === 200;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async createQuestion(topicID, questionData) {
        // this.setLoading(true)
        try {
            const response = await QuestionService.createQuestion(topicID, questionData);
            this.questions = await this.getQuestionsForTopic(topicID);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async updateQuestion(questionID, question) {
        // this.setLoading(true)
        try {
            const response = await QuestionService.updateQuestion(questionID, question);
            this.questions = await this.getQuestionsForTopic(questionID);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async deleteQuestion(questionID) {
        // this.setLoading(true)
        try {
            const response = await QuestionService.deleteQuestion(questionID);
            // this.questions = await this.getQuestionsForTopic(topicID);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async getQuestionsForTopic(topicID) {
        // this.setLoading(true)
        try {
            const response = await QuestionService.getQuestionsForTopic(topicID);
            this.questions = response.data;
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async getQuestionByID(questionID) {
        // this.setLoading(true)
        try {
            const response = await QuestionService.getQuestionByID(questionID)
            this.question = response.data;
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }
}