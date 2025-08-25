const CourseService = require('../services/course-service');
const TopicService = require('../services/topic-service');
const ApiError = require('../exceptions/api-error');

class CourseController {
    async getAllCourses(req, res, next) {
        try {
            const courses = await CourseService.getAllCourses();
            return res.json(courses);
        } catch (e) {
            next(e);
        }
    }

    async getCourseByID(req, res, next) {
        try {
            const { courseID } = req.params;
            const course = await CourseService.getCourseByID(courseID);
            return res.json(course);
        } catch (e) {
            next(e);
        }
    }

    async getTopicsForCourse(req, res, next) {
        try {
            const { courseID } = req.params;
            const topics = await TopicService.getTopicsForCourse(courseID);
            return res.json(topics);
        } catch (e) {
            next(e);
        }
    }

    async createCourse(req, res, next) {
        try {
            const { title, description } = req.body;
            const courseData = await CourseService.createCourse(title, description);
            return res.json(courseData);
        } catch (e) {
            next(e);
        }
    }

    async updateCourse(req, res, next) {
        try {
            const { courseID } = req.params;
            const { title, description, topics } = req.body;
            const updatedCourse = await CourseService.updateCourse(courseID, title, description, topics);
            return res.json(updatedCourse);
        } catch (e) {
            next(e);
        }
    }

    async deleteCourse(req, res, next) {
        try {
            const { courseID } = req.params;
            await CourseService.deleteCourse(courseID);
            return res.json({ message: 'Курс успешно удален' });
        } catch (e) {
            next(e);
        }
    }

    async updateTopicOrder(req, res, next) {
        try {
            const { courseID } = req.params;
            const { topics } = req.body; // Получаем topics напрямую
            const updatedCourse = await CourseService.updateTopicOrder(courseID, topics);
            return res.json(updatedCourse);
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new CourseController();