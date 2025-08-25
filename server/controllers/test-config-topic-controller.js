const TestConfigTopicService = require('../services/test-config-topic-service');
const ApiError = require('../exceptions/api-error');

class TestConfigTopicController {
    async createTestConfigTopic(req, res, next) {
        try {
            const { topicID } = req.params;
            const data = req.body;
            const testConfigTopic = await TestConfigTopicService.createTestConfigTopic(topicID, data);
            return res.json(testConfigTopic);
        } catch (e) {
            next(e);
        }
    }

    async getTestConfigTopic(req, res, next) {
        try {
            const { topicID } = req.params;
            const testConfigTopic = await TestConfigTopicService.getTestConfigTopic(topicID);
            return res.json(testConfigTopic);
        } catch (e) {
            next(e);
        }
    }

    async updateTestConfigTopic(req, res, next) {
        try {
            const { testConfigTopicID } = req.params;
            const data = req.body;
            const testConfigTopic = await TestConfigTopicService.updateTestConfigTopic(testConfigTopicID, data);
            return res.json(testConfigTopic);
        } catch (e) {
            next(e);
        }
    }

    async deleteTestConfigTopic(req, res, next) {
        try {
            const { testConfigTopicID } = req.params;
            await TestConfigTopicService.deleteTestConfigTopic(testConfigTopicID);
            return res.status(204).send();
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new TestConfigTopicController();