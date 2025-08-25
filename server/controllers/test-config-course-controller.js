const TestConfigCourseService = require('../services/test-config-course-service');
const ApiError = require('../exceptions/api-error');

class TestConfigCourseController {
    async createTestConfigCourse(req, res, next) {
        try {
            const { courseID } = req.params;
            const data = req.body;
            const testConfigCourse = await TestConfigCourseService.createTestConfigCourse(courseID, data);
            return res.json(testConfigCourse);
        } catch (e) {
            next(e);
        }
    }

    async getTestConfigCourse(req, res, next) {
        try {
            const { courseID } = req.params;
            const testConfigCourse = await TestConfigCourseService.getTestConfigCourse(courseID);
            return res.json(testConfigCourse);
        } catch (e) {
            next(e);
        }
    }

    async updateTestConfigCourse(req, res, next) {
        try {
            const { testConfigCourseID } = req.params;
            const data = req.body;
            const testConfigCourse = await TestConfigCourseService.updateTestConfigCourse(testConfigCourseID, data);
            return res.json(testConfigCourse);
        } catch (e) {
            next(e);
        }
    }

    async deleteTestConfigCourse(req, res, next) {
        try {
            const { testConfigCourseID } = req.params;
            await TestConfigCourseService.deleteTestConfigCourse(testConfigCourseID);
            return res.status(204).send()
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new TestConfigCourseController();