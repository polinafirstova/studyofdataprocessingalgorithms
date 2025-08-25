import $api from "../http";

export default class TestConfigCourseService {
    static async createTestConfigCourse(courseID, data) {
        return $api.post(`/courses/${courseID}/test-config`, data);
    }

    static async getTestConfigCourse(courseID) {
        return $api.get(`/courses/${courseID}/test-config`);
    }

    static async updateTestConfigCourse(courseID, testConfigCourseID, data) {
        return $api.put(`/courses/${courseID}/test-config/${testConfigCourseID}`, data);
    }

    static async deleteTestConfigCourse(courseID, testConfigCourseID) {
        return $api.delete(`/courses/${courseID}/test-config/${testConfigCourseID}`);
    }
}