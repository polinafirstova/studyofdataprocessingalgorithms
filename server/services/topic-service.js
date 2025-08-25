const TopicModel = require('../models/topic-model');
const CourseModel = require('../models/course-model');
const TestConfigTopicModel = require('../models/test-config-topic-model');
const ApiError = require('../exceptions/api-error');

class TopicService {
    async getTopicByID(topicID) {
        const topic = await TopicModel.findById(topicID).populate('questions')
        if (!topic) {
            throw ApiError.NotFound(`Тема с ID ${topicID} не найдена`);
        }
        return topic;
    }

    async createTopic(courseID, title, content, visualizationID) {
        const topic = await TopicModel.create({ courseID, title, content, visualizationID });
        return topic;
    }

    async updateTopic(topicID, title, content, visualizationID) {
        const topic = await TopicModel.findByIdAndUpdate(topicID, { title, content, visualizationID }, { new: true });
        if (!topic) {
            throw ApiError.NotFound(`Тема с ID ${topicID} не найдена`);
        }
        return topic;
    }

    async deleteTopic(topicID) {
        const topic = await TopicModel.findById(topicID);
        if (!topic) {
            throw ApiError.NotFound(`Тема с ID ${topicID} не найдена`);
        }

        const course = await CourseModel.findById(topic.courseID);
        if (!course) {
            throw ApiError.NotFound(`Курс с ID ${topic.courseID} не найден`);
        }

        course.topics = course.topics.filter(topicInfo => !topicInfo.topicID.equals(topicID));
        await course.save();
        await TestConfigTopicModel.findByIdAndDelete(topic.testConfiguration);
        await TopicModel.findByIdAndDelete(topicID);
    }

    async deleteTopicsByCourseID(courseID) {
        const topics = await TopicModel.find({ courseID });

        for (const topic of topics) {
            await TestConfigTopicModel.findByIdAndDelete(topic.testConfiguration);
        }

        await TopicModel.deleteMany({ courseID });
    }

    async addTopicToCourse(courseID, topicID, order) {
        const course = await CourseModel.findByIdAndUpdate(
            courseID,
            { $push: { topics: { topicID, order } } },
            { new: true }
        );

        if (!course) {
            throw ApiError.NotFound(`Курс с ID ${courseID} не найден`);
        }

        return course;
    }

    async getTopicsForCourse(courseID) {
        const course = await CourseModel.findById(courseID);
        if (!course) {
            throw ApiError.NotFound(`Курс с ID ${courseID} не найден`);
        }

        const topics = await TopicModel.find({ courseID });

        const topicMap = {};
        topics.forEach(topic => {
            topicMap[topic._id] = topic;
        });

        const sortedTopics = course.topics
            .map(topicInfo => topicMap[topicInfo.topicID])
            .filter(topic => topic !== undefined)
        console.log(sortedTopics)
        return sortedTopics;
    }
}

module.exports = new TopicService();