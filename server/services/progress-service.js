const CourseProgressModel = require('../models/progress-course-model');
const TopicProgressModel = require('../models/progress-topic-model');
const TestResultModel = require('../models/test-result-model');
const TopicModel = require('../models/topic-model');
const TestModel = require('../models/test-model');

class ProgressService {
    async createCourseProgress(userID, courseID) {
        const courseProgress = await CourseProgressModel.create({ userID, courseID, isCompleted: false, score: 0 });

        const topics = await TopicModel.find({ courseID }).sort({ order: 1 }).limit(1);
        if (topics.length > 0) {
            await this.createTopicProgress(userID, topics[0]._id);
        }

        return courseProgress;
    }

    async createTopicProgress(userID, topicID) {
        const topicProgress = await this.getTopicProgress(userID, topicID)

        if (!topicProgress) {
            topicProgress = await TopicProgressModel.create({ userID, topicID, isCompleted: false });
        }

        await this.recalculateTopicProgress(userID, topicID)

        return topicProgress
    }

    async getCourseProgress(userID, courseID) {
        return await CourseProgressModel.findOne({ userID, courseID });
    }

    async getTopicProgress(userID, topicID) {
        return await TopicProgressModel.findOne({ userID, topicID });
    }

    async updateCourseProgress(progressID, updates) {
        const progress = await CourseProgressModel.findById(progressID);
        if (!progress) {
            throw new Error(`Course progress with ID ${progressID} not found`);
        }
        Object.assign(progress, updates);
        return await progress.save();
    }

    async updateTopicProgress(progressID, updates) {
        const progress = await TopicProgressModel.findById(progressID);
        if (!progress) {
            throw new Error(`Topic progress with ID ${progressID} not found`);
        }
        Object.assign(progress, updates);
        return await progress.save();
    }

    async recalculateCourseProgress(userID, courseID) {
        const courseProgress = await this.getCourseProgress(userID, courseID);
        if (!courseProgress) {
            return null;
        }

        const topics = await TopicModel.find({ courseID });
        let totalTopics = topics.length;
        let completedTopics = await TopicProgressModel.countDocuments({
            userID,
            topicID: { $in: topics.map(topic => topic._id) },
            isCompleted: true
        });

        const courseTests = await TestModel.find({ entityID: courseID, testType: 'course' });
        let courseTestCompleted = false;

        for (const test of courseTests) {
            totalTopics++;
            const testResults = await TestResultModel.find({
                userID,
                testID: test._id,
                status: 'completed'
            });

            if (testResults.length > 0) {
                courseTestCompleted = true;
                break;
            }
        }

        if (courseTestCompleted) {
            completedTopics++;
        }

        courseProgress.score = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;
        courseProgress.isCompleted = courseProgress.score >= 100;
        await courseProgress.save();

        return courseProgress;
    }

    async recalculateTopicProgress(userID, topicID) {
        const topicProgress = await this.getTopicProgress(userID, topicID);
        if (!topicProgress) {
            return null;
        }

        const tests = await TestModel.find({ entityID: topicID, testType: 'topic' });

        let isTopicCompleted = false;

        for (const test of tests) {
            const testResults = await TestResultModel.find({
                userID,
                testID: test._id,
                status: 'completed'
            });

            if (testResults.length > 0) {
                isTopicCompleted = true;
                break;
            }
        }

        topicProgress.isCompleted = isTopicCompleted;
        await topicProgress.save();

        const topic = await TopicModel.findById(topicID);
        if (topic) {
            await this.recalculateCourseProgress(userID, topic.courseID);
        }

        return topicProgress;
    }

    async getTestProgress(testResultID) {
        return await TestResultModel.findById(testResultID);
    }

    async getAllCourseProgresses(userID) {
        return await CourseProgressModel.find({ userID });
    }

    async getAllTopicProgresses(userID) {
        return await TopicProgressModel.find({ userID });
    }

    async getAllTestProgresses(userID) {
        return await TestResultModel.find({ userID });
    }

    async getTestProgressByTopicID(userID, topicID) {
        const tests = await TestModel.find({ entityID: topicID, testType: 'topic' });
        if (!tests || tests.length === 0) {
            return [];
        }
    
        const testIDs = tests.map(test => test._id);
    
        return await TestResultModel.find({
            userID: userID,
            testID: { $in: testIDs }
        });
    }
    
    async getTestProgressByCourseID(userID, courseID) {
        const tests = await TestModel.find({ entityID: courseID, testType: 'course' });
        if (!tests || tests.length === 0) {
            return [];
        }
    
        const testIDs = tests.map(test => test._id);
    
        return await TestResultModel.find({
            userID: userID,
            testID: { $in: testIDs }
        });
    }
}

module.exports = new ProgressService();