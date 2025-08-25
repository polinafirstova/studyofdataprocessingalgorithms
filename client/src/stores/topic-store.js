import { makeAutoObservable } from 'mobx';
import TopicService from '../services/topic-service';

export default class TopicStore {
    topic = {};
    topics = [];
    questionTypeCounts = {}
    isLoading = false

    constructor() {
        makeAutoObservable(this);
    }

    setTopic(topic) {
        this.topic = topic;
    }

    setTopics(topics) {
        this.topics = topics;
    }

    setQuestionTypeCounts(questionTypeCounts) {
        this.questionTypeCounts = questionTypeCounts;
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    async getTopicByID(topicID) {
        // this.setLoading(true)
        try {
            const response = await TopicService.getTopicByID(topicID);
            console.log(response.data)
            this.setTopic(response.data.topic);
            this.setQuestionTypeCounts(response.data.questionTypeCounts);
            return response.data.topic;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async getTopicsForCourse(courseID) {
        // this.setLoading(true)
        try {
            const response = await TopicService.getTopicsForCourse(courseID);
            this.setTopics(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async createTopic(courseID, title, content, visualizationID) {
        // this.setLoading(true)
        try {
            const response = await TopicService.createTopic(courseID, title, content, visualizationID);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async updateTopic(topicID, title, content, visualizationID) {
        // this.setLoading(true)
        try {
            const response = await TopicService.updateTopic(topicID, title, content, visualizationID);
            this.setTopic(response.data);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async deleteTopic(topicID) {
        // this.setLoading(true)
        try {
            const response = await TopicService.deleteTopic(topicID);
            this.setTopic({});
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }
}