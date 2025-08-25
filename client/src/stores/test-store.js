import { makeAutoObservable } from 'mobx';
import TestService from "../services/test-service";

class TestStore {
    isLoading = false;
    testConfig = null;
    test = null;
    answers = null;

    constructor() {
        makeAutoObservable(this);
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    setTestConfig(config) {
        this.testConfig = config;
    }

    setTest(test) {
        this.test = test;
    }

    setAnswers(answers) {
        this.answers = answers;
    }

    async createTest(entityID, testType) {
        // this.setLoading(true);
        try {
            const response = await TestService.createTest(entityID, testType);
            this.setTest(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async getTestByID(testID) {
        // this.setLoading(true);
        try {
            const response = await TestService.getTestByID(testID);
            this.setTest(response.data);
            console.log(response.data)
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async getTestResultByTestID(testID) {
        // this.setLoading(true);
        try {
            const response = await TestService.getTestResultByTestID(testID);
            this.setAnswers(response.data);
            console.log(response.data)
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async updateTestResult(testID, answers) {
        // this.setLoading(true);
        try {
            await TestService.updateTestResult(testID, answers);
            return true;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false);
        }
    }

    async checkTest(testID, answers) {
        // this.setLoading(true);
        try {
            const response = await TestService.checkTest(testID, answers);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async getTestResultByID(testResultID) {
        // this.setLoading(true);
        try {
            const response = await TestService.getTestResultByID(testResultID);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async getTestResultsByEntityIdAndType(entityID, testType) {
        // this.setLoading(true);
        try {
            const response = await TestService.getTestResultsByEntityIdAndType(entityID, testType);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async updateQuestionScores(testResultID, editedScores, editedComments) {
        // this.setLoading(true);
        try {
            await TestService.updateQuestionScores(testResultID, editedScores, editedComments);
            return true;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false);
        }
    }
}

export default TestStore;