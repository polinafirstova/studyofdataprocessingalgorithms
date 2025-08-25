import $api from "../http";

export default class TopicService {
    static async getTopicByID(topicID) {
        return $api.get(`/topics/${topicID}`)
    }

    static async createTopic(courseID, title, content, visualizationID) {
        return $api.post(`/courses/${courseID}/topics`, { title, content, visualizationID })
    }

    static async updateTopic(topicID, title, content, visualizationID) {
        return $api.put(`/topics/${topicID}`, { title, content, visualizationID })
    }

    static async deleteTopic(topicID) {
        return $api.delete(`/topics/${topicID}`)
    }

    static async getTopicsForCourse(courseID) {
        return $api.get(`/courses/${courseID}/topics`)
    }
}