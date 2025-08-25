import { makeAutoObservable } from 'mobx';
import TestConfigTopicService from "../services/test-config-topic-service";

class TestConfigTopicStore {
    isLoading = false;
    testConfigTopic = null;

    constructor() {
        makeAutoObservable(this);
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    setTestConfigTopic(config) {
        this.testConfigTopic = config;
    }

    async createTestConfigTopic(topicID, data) {
        // this.setLoading(true);
        try {
            const response = await TestConfigTopicService.createTestConfigTopic(topicID, data);
            this.setTestConfigTopic(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async getTestConfigTopic(topicID) {
        // this.setLoading(true);
        try {
            const response = await TestConfigTopicService.getTestConfigTopic(topicID);
            this.setTestConfigTopic(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async updateTestConfigTopic(topicID, testConfigTopicID, data) {
        // this.setLoading(true);
        try {
            const response = await TestConfigTopicService.updateTestConfigTopic(topicID, testConfigTopicID, data);
            this.setTestConfigTopic(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
            return null;
        } finally {
            this.setLoading(false);
        }
    }

    async deleteTestConfigTopic(topicID, testConfigTopicID) {
        // this.setLoading(true);
        try {
            await TestConfigTopicService.deleteTestConfigTopic(topicID, testConfigTopicID);
            this.setTestConfigTopic(null);
            return true;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false);
        }
    }
}

export default TestConfigTopicStore;