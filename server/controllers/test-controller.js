const TestService = require('../services/test-service');
const ApiError = require('../exceptions/api-error');

class TestController {
    async createTest(req, res, next) {
        try {
            const { entityID } = req.params;
            const { testType } = req.body;
            const userID = req.user.id;
            const test = await TestService.createTest(entityID, testType, userID);
            return res.json(test);
        } catch (e) {
            next(e);
        }
    }

    async getTestByID(req, res, next) {
        try {
            const { testID } = req.params;
            const test = await TestService.getTestByID(testID);
            return res.json(test);
        } catch (e) {
            next(e);
        }
    }

    async getTestResultByTestID(req, res, next) {
        try {
            const { testID } = req.params;
            const test = await TestService.getTestResultByTestID(testID);
            return res.json(test);
        } catch (e) {
            next(e);
        }
    }

    async updateTestResult(req, res, next) {
        try {
            const { testID } = req.params;
            const { answers } = req.body;
            await TestService.updateTestResult(testID, answers);
            return res.json({ message: 'Test result updated successfully' });
        } catch (e) {
            next(e);
        }
    }

    async checkTest(req, res, next) {
        try {
            const { testID } = req.params;
            const { answers } = req.body;
            const userID = req.user.id;
            console.log(answers)
            const result = await TestService.checkTest(testID, userID, answers);
            return res.json(result);
        } catch (e) {
            next(e);
        }
    }

    async getTestResultByID(req, res) {
        try {
            const { testResultID } = req.params;
            const testResult = await TestService.getTestResultByID(testResultID);
            return res.json(testResult);
        } catch (e) {
            console.error(e);
            return res.status(500).json({ message: e.message, error: e });
        }
    }

    async getTestResultsByEntityIdAndType(req, res) {
        try {
            const { entityID, testType } = req.params;
            const testResults = await TestService.getTestResultsByEntityIdAndType(entityID, testType);
            return res.json(testResults);
        } catch (e) {
            console.log(e)
            res.status(500).json({ message: e.message })
        }
    }

    async updateQuestionScores(req, res, next) {
        try {
            const { testResultID } = req.params;
            const { editedScores, editedComments } = req.body;

            const updatedTestResult = await TestService.updateQuestionScores(testResultID, editedScores, editedComments);

            return res.json(updatedTestResult);
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new TestController();