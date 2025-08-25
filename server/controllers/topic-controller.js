const TopicService = require('../services/topic-service')

class TopicController {
    async getTopicByID(req, res, next) {
        try {
            const { topicID } = req.params;
            const topic = await TopicService.getTopicByID(topicID)
            const questionTypeCounts = topic.questions.reduce((counts, question) => {
                counts[question.questionType] = (counts[question.questionType] || 0) + 1
                return counts
            }, {})
            questionTypeCounts.total = topic.questions.length
            return res.json({ topic, questionTypeCounts });
        } catch (e) {
            next(e);
        }
    }

    async createTopic(req, res, next) {
        try {
            const { courseID } = req.params;
            const { title, content, visualizationID, testConfig } = req.body;
            const topicData = await TopicService.createTopic(courseID, title, content, visualizationID, testConfig);
            return res.json(topicData);
        } catch (e) {
            next(e);
        }
    }

    async updateTopic(req, res, next) {
        try {
            const { topicID } = req.params;
            const { title, content, visualizationID } = req.body;
            const updatedTopic = await TopicService.updateTopic(topicID, title, content, visualizationID);
            return res.json(updatedTopic);
        } catch (e) {
            next(e);
        }
    }

    async deleteTopic(req, res, next) {
        try {
            const { topicID } = req.params;
            await TopicService.deleteTopic(topicID);
            return res.json({ message: 'Тема успешно удалена' });
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new TopicController();