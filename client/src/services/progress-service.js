import $api from "../http";

export default class ProgressService {
    static async getCourseProgress(courseID) {
        return $api.get(`/progress/courses/${courseID}`);
    }

    static async getTopicProgress(topicID) {
        return $api.get(`/progress/topics/${topicID}`);
    }

    static async getTestProgress(testResultID) {
        return $api.get(`/progress/tests/${testResultID}`);
    }

    static async createCourseProgress(courseID) {
        return $api.post(`/progress/courses`, { courseID });
    }

    static async createTopicProgress(topicID) {
        return $api.post(`/progress/topics`, { topicID });
    }

    static async getAllCourseProgresses() {
        return $api.get(`/progress/courses`);
    }

    static async getAllTopicProgresses() {
        return $api.get(`/progress/topics`);
    }

    static async getAllTestProgresses() {
        return $api.get(`/progress/tests`);
    }

    static async getTestProgressByTopicID(topicID) {
        return $api.get(`/progress/tests/topic/${topicID}`);
    }

    static async getTestProgressByCourseID(courseID) {
        return $api.get(`/progress/tests/course/${courseID}`);
    }
}