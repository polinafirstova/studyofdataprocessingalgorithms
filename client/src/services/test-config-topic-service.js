import $api from "../http";

export default class TestConfigTopicService {
    static async createTestConfigTopic(topicID, data) {
        return $api.post(`/topics/${topicID}/test-config`, data);
    }

    static async getTestConfigTopic(topicID) {
        return $api.get(`/topics/${topicID}/test-config`);
    }

    static async updateTestConfigTopic(topicID, testConfigTopicID, data) {
        return $api.put(`/topics/${topicID}/test-config/${testConfigTopicID}`, data);
    }

    static async deleteTestConfigTopic(topicID, testConfigTopicID) {
        return $api.delete(`/topics/${topicID}/test-config/${testConfigTopicID}`);
    }
}