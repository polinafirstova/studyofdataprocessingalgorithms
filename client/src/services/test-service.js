import $api from "../http";

export default class TestService {
    static async createTest(entityID, testType) {
        return $api.post(`/tests/${entityID}`, {testType});
    }

    static async getTestByID(testID) {
        return $api.get(`/tests/${testID}`);
    }

    static async getTestResultByTestID(testID) {
        return $api.get(`/tests/${testID}/answers`);
    }

    static async updateTestResult(testID, answers) {
        return $api.put(`/tests/${testID}`, { answers });
    }

    static async checkTest(testID, answers) {
        return $api.post(`/tests/${testID}/check`, { answers });
    }

    static async getTestResultByID(testResultID) {
        return $api.get(`/tests/result/${testResultID}`);
    }

    static async getTestResultsByEntityIdAndType(entityID, testType) {
        return $api.get(`/tests/results/${entityID}/${testType}`)
    }

    static async updateQuestionScores(testResultID, editedScores, editedComments) {
        return $api.put(`/tests/result/${testResultID}/scores`, { editedScores, editedComments });
    }
}