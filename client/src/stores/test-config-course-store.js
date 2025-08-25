import { makeAutoObservable } from 'mobx';
import TestConfigCourseService from "../services/test-config-course-service";

class TestConfigCourseStore {
    isLoading = false;
    testConfigCourse = null;

    constructor() {
        makeAutoObservable(this);
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    setTestConfigCourse(config) {
        this.testConfigCourse = config;
    }

    async createTestConfigCourse(courseID, data) {
        // this.setLoading(true);
        try {
            const response = await TestConfigCourseService.createTestConfigCourse(courseID, data);
            this.setTestConfigCourse(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async getTestConfigCourse(courseID) {
        // this.setLoading(true);
        try {
            const response = await TestConfigCourseService.getTestConfigCourse(courseID);
            this.setTestConfigCourse(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async updateTestConfigCourse(courseID, testConfigCourseID, data) {
        // this.setLoading(true);
        try {
            const response = await TestConfigCourseService.updateTestConfigCourse(courseID, testConfigCourseID, data);
            this.setTestConfigCourse(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async deleteTestConfigCourse(courseID, testConfigCourseID) {
        // this.setLoading(true);
        try {
            await TestConfigCourseService.deleteTestConfigCourse(courseID, testConfigCourseID);
            this.setTestConfigCourse(null);
            return true;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false);
        }
    }
}

export default TestConfigCourseStore;