const CourseModel = require('../models/course-model');
const ApiError = require('../exceptions/api-error');
const TopicService = require('./topic-service');

class CourseService {
    async getAllCourses() {
        return await CourseModel.find();
    }

    async getCourseByID(courseID) {
        const course = await CourseModel.findById(courseID);
        if (!course) {
            throw ApiError.NotFound(`Курс с ID ${courseID} не найден`);
        }
        return course;
    }

    async createCourse(title, description) {
        return await CourseModel.create({ title, description });
    }

    async updateCourse(courseID, title, description, topics) {
        const course = await CourseModel.findByIdAndUpdate(courseID, { title, description, topics }, { new: true });
        if (!course) {
            throw ApiError.NotFound(`Курс с ID ${courseID} не найден`);
        }
        return course;
    }

    async deleteCourse(courseID) {
        const course = await CourseModel.findById(courseID);
        if (!course) {
            throw ApiError.NotFound(`Курс с ID ${courseID} не найден`);
        }

        await TopicService.deleteTopicsByCourseID(courseID);
        await CourseModel.findByIdAndDelete(courseID);
    }

    async updateTopicOrder(courseID, topics) {
        const course = await CourseModel.findByIdAndUpdate(courseID, { topics: topics }, { new: true })

        if (!course) {
            throw ApiError.NotFound(`Курс с ID ${courseID} не найден`);
        }
        return course;
    }
}

module.exports = new CourseService();