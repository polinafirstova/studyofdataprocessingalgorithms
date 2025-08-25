import { makeAutoObservable } from 'mobx';
import CourseService from '../services/course-service';

export default class CourseStore {
    course = {};
    courses = [];
    isLoading = false

    constructor() {
        makeAutoObservable(this);
    }

    setCourse(course) {
        this.course = course;
    }

    setCourses(courses) {
        this.courses = courses;
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    async getAllCourses() {
        // this.setLoading(true)
        try {
            const response = await CourseService.getAllCourses();
            this.setCourses(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async getCourseByID(courseID) {
        // this.setLoading(true)
        try {
            const response = await CourseService.getCourseByID(courseID);
            this.setCourse(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async createCourse(title, description) {
        // this.setLoading(true)
        try {
            const response = await CourseService.createCourse(title, description);
            this.setCourse(response.data);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async updateCourse(courseID, title, description, topics) {
        // this.setLoading(true)
        try {
            const response = await CourseService.updateCourse(courseID, title, description, topics);
            this.setCourse(response.data);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async deleteCourse(courseID) {
        // this.setLoading(true)
        try {
            const response = await CourseService.deleteCourse(courseID);
            this.setCourse({});
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async updateTopicOrder(courseID, topics) {
        // this.setLoading(true)
        try {
            const response = await CourseService.updateTopicOrder(courseID, topics);
            this.setTopics(response.data);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }
}