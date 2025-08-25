const TestConfigCourseModel = require('../models/test-config-course-model');
const ApiError = require('../exceptions/api-error');

class TestConfigCourseService {
    async createTestConfigCourse(courseID, data) {
        try {
            const testConfigCourse = await TestConfigCourseModel.create({
                courseID: courseID,
                ...data
            });
            return testConfigCourse;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при создании TestConfigCourse");
        }
    }

    async getTestConfigCourse(courseID) {
        try {
            const testConfigCourse = await TestConfigCourseModel.findOne({ courseID: courseID });
            if (!testConfigCourse) {
                throw ApiError.NotFound(`TestConfigCourse для courseID ${courseID} не найден`);
            }
            return testConfigCourse;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при получении TestConfigCourse");
        }
    }

    async updateTestConfigCourse(testConfigCourseID, data) {
        try {
            const testConfigCourse = await TestConfigCourseModel.findByIdAndUpdate(testConfigCourseID, data, { new: true });
            if (!testConfigCourse) {
                throw ApiError.NotFound(`TestConfigCourse с ID ${testConfigCourseID} не найден`);
            }
            return testConfigCourse;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при обновлении TestConfigCourse");
        }
    }

    async deleteTestConfigCourse(testConfigCourseID) {
        try {
            const testConfigCourse = await TestConfigCourseModel.findByIdAndDelete(testConfigCourseID);
            if (!testConfigCourse) {
                throw ApiError.NotFound(`TestConfigCourse с ID ${testConfigCourseID} не найден`);
            }
            return;
        } catch (e) {
            console.error(e);
            throw ApiError.BadRequest("Ошибка при удалении TestConfigCourse");
        }
    }
}

module.exports = new TestConfigCourseService();