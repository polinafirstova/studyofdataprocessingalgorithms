const ProgressService = require('../services/progress-service');

class ProgressController {
    async getCourseProgress(req, res, next) {
        try {
            const { courseID } = req.params;
            const userID = req.user.id;
            const progress = await ProgressService.getCourseProgress(userID, courseID);
            return res.json(progress);
        } catch (e) {
            next(e);
        }
    }

    async getTopicProgress(req, res, next) {
        try {
            const { topicID } = req.params;
            const userID = req.user.id;
            const progress = await ProgressService.getTopicProgress(userID, topicID);
            return res.json(progress);
        } catch (e) {
            next(e);
        }
    }

    async createCourseProgress(req, res, next) {
        try {
            const { courseID } = req.body;
            const userID = req.user.id;
            const progress = await ProgressService.createCourseProgress(userID, courseID);
            return res.json(progress);
        } catch (e) {
            next(e);
        }
    }

    async createTopicProgress(req, res, next) {
        try {
            const { topicID } = req.body;
            const userID = req.user.id;
            const progress = await ProgressService.createTopicProgress(userID, topicID);
            return res.json(progress);
        } catch (e) {
            next(e);
        }
    }

    async getTestProgress(req, res, next) {
        try {
            const { testResultID } = req.params;
            const progress = await ProgressService.getTestProgress(testResultID);
            return res.json(progress);
        } catch (e) {
            next(e);
        }
    }

    async getAllCourseProgresses(req, res, next) {
        try {
            const userID = req.user.id;
            const progresses = await ProgressService.getAllCourseProgresses(userID);
            return res.json(progresses);
        } catch (e) {
            next(e);
        }
    }

    async getAllTopicProgresses(req, res, next) {
        try {
            const userID = req.user.id;
            const progresses = await ProgressService.getAllTopicProgresses(userID);
            return res.json(progresses);
        } catch (e) {
            next(e);
        }
    }

    async getAllTestProgresses(req, res, next) {
        try {
            const userID = req.user.id;
            const progresses = await ProgressService.getAllTestProgresses(userID);
            return res.json(progresses);
        } catch (e) {
            next(e);
        }
    }

    async getTestProgressByTopicID(req, res, next) {
        try {
            const { topicID } = req.params;
            const userID = req.user.id;
            const progresses = await ProgressService.getTestProgressByTopicID(userID, topicID);
            return res.json(progresses);
        } catch (e) {
            next(e);
        }
    }

    async getTestProgressByCourseID(req, res, next) {
        try {
            const { courseID } = req.params;
            const userID = req.user.id;
            const progresses = await ProgressService.getTestProgressByCourseID(userID, courseID);
            return res.json(progresses);
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new ProgressController();