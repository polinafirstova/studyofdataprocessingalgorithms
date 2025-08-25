const TestConfigTopicModel = require('../models/test-config-topic-model');
const QuestionService = require('./question-service');
const ApiError = require('../exceptions/api-error');

class TestConfigTopicService {
    async createTestConfigTopic(topicID, data) {
        try {
            console.log(data)
            const testConfigTopic = await TestConfigTopicModel.create({
                topicID: topicID,
                ...data
            });

            await this.ensureEnoughQuestions(topicID, testConfigTopic);

            return testConfigTopic;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при создании TestConfigTopic");
        }
    }

    async getTestConfigTopic(topicID) {
        try {
            const testConfigTopic = await TestConfigTopicModel.findOne({ topicID: topicID });
            if (!testConfigTopic) {
                throw ApiError.NotFound(`TestConfigTopic для topicID ${topicID} не найден`);
            }
            return testConfigTopic;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при получении TestConfigTopic");
        }
    }

    async updateTestConfigTopic(testConfigTopicID, data) {
        try {
            const testConfigTopic = await TestConfigTopicModel.findByIdAndUpdate(testConfigTopicID, data, { new: true });
            if (!testConfigTopic) {
                throw ApiError.NotFound(`TestConfigTopic с ID ${testConfigTopicID} не найден`);
            }

            const topicID = testConfigTopic.topicID;
            await this.ensureEnoughQuestions(topicID, testConfigTopic);

            return testConfigTopic;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при обновлении TestConfigTopic");
        }
    }

    async deleteTestConfigTopic(testConfigTopicID) {
        try {
            console.log(testConfigTopicID)
            const testConfigTopic = await TestConfigTopicModel.findByIdAndDelete(testConfigTopicID);
            if (!testConfigTopic) {
                throw ApiError.NotFound(`TestConfigTopic с ID ${testConfigTopicID} не найден`);
            }
            return;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при удалении TestConfigTopic");
        }
    }

    async ensureEnoughQuestions(topicID, testConfigTopic) {
        const { questionTypeDistribution, totalQuestions } = testConfigTopic;
    
        const maxSingleChoice = questionTypeDistribution['single-choice']?.max || 0;
        const maxMultipleChoice = questionTypeDistribution['multiple-choice']?.max || 0;
        const maxOpenEnded = questionTypeDistribution['open-ended']?.max || 0;
    
        let questions = await QuestionService.getQuestionsForTopic(topicID);
    
        let singleChoiceCount = questions.filter(q => q.questionType === 'single-choice').length;
        let multipleChoiceCount = questions.filter(q => q.questionType === 'multiple-choice').length;
        let openEndedCount = questions.filter(q => q.questionType === 'open-ended').length;
    
        let singleChoiceToGenerate = Math.max(0, maxSingleChoice - singleChoiceCount);
        let multipleChoiceToGenerate = Math.max(0, maxMultipleChoice - multipleChoiceCount);
        let openEndedToGenerate = Math.max(0, maxOpenEnded - openEndedCount);
    
        let totalToGenerate = singleChoiceToGenerate + multipleChoiceToGenerate + openEndedToGenerate;
        if (totalToGenerate > totalQuestions) {
            const scaleFactor = totalQuestions / totalToGenerate;
            singleChoiceToGenerate = Math.floor(singleChoiceToGenerate * scaleFactor);
            multipleChoiceToGenerate = Math.floor(multipleChoiceToGenerate * scaleFactor);
            openEndedToGenerate = Math.floor(openEndedToGenerate * scaleFactor);
        }
    
        if (singleChoiceToGenerate > 0 || multipleChoiceToGenerate > 0 || openEndedToGenerate > 0) {
            try {
                await QuestionService.generateQuestionsForTopic(
                    topicID,
                    singleChoiceToGenerate,
                    multipleChoiceToGenerate,
                    openEndedToGenerate
                );
            } catch (error) {
                console.error("Error generating questions:", error);
            }
        }
    }
}

module.exports = new TestConfigTopicService();