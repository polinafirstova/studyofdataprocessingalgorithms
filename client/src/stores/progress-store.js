import { makeAutoObservable } from 'mobx';
import ProgressService from '../services/progress-service';

export default class ProgressStore {
    courseProgresses = [];
    topicProgresses = [];
    testProgresses = [];
    isLoading = false;

    constructor() {
        makeAutoObservable(this);
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    setCourseProgresses(progresses) {
        this.courseProgresses = progresses;
    }

    setTopicProgresses(progresses) {
        this.topicProgresses = progresses;
    }

    setTestProgresses(progresses) {
        this.testProgresses = progresses;
    }

    async getCourseProgress(courseID) {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getCourseProgress(courseID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getTopicProgress(topicID) {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getTopicProgress(topicID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getTestProgress(testResultID) {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getTestProgress(testResultID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async createCourseProgress(courseID) {
        // this.setLoading(true);
        try {
            const response = await ProgressService.createCourseProgress(courseID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async createTopicProgress(topicID) {
        // this.setLoading(true);
        try {
            const response = await ProgressService.createTopicProgress(topicID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getAllCourseProgresses() {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getAllCourseProgresses();
            this.setCourseProgresses(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getAllTopicProgresses() {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getAllTopicProgresses();
            this.setTopicProgresses(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getAllTestProgresses() {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getAllTestProgresses();
            this.setTestProgresses(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getTestProgressByTopicID(topicID) {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getTestProgressByTopicID(topicID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getTestProgressByCourseID(courseID) {
        // this.setLoading(true);
        try {
            const response = await ProgressService.getTestProgressByCourseID(courseID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }
}