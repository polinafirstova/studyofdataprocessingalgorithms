import $api from "../http";

export default class CourseService {
    static async getAllCourses() {
        return $api.get(`/courses`)
    }

    static async getCourseByID(courseID) {
        return $api.get(`/courses/${courseID}`)
    }

    static async createCourse(title, description) {
        return $api.post(`/courses`, { title, description })
    }

    static async updateCourse(courseID, title, description, topics) {
        return $api.put(`/courses/${courseID}`, { title, description, topics })
    }

    static async deleteCourse(courseID) {
        return $api.delete(`/courses/${courseID}`)
    }

    static async updateTopicOrder(courseID, newOrder) {
        return $api.put(`/courses/${courseID}/topics/order`, { newOrder });
    }
}