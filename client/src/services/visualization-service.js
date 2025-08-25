import $api from "../http";

export default class VisualizationService {
    static async getVisualizationByTopicID(topicID) {
        return $api.get(`/topics/${topicID}/visualization`);
    }

    static async getVisualizationByID(visualizationID) {
        return $api.get(`/visualizations/${visualizationID}`);
    }

    static async createVisualization(topicID, code, functions) {
        return $api.post(`/topics/${topicID}/visualization`, { code, functions });
    }

    static async updateVisualization(visualizationID, code, functions) {
        return $api.put(`/visualizations/${visualizationID}`, { code, functions });
    }

    static async deleteVisualization(topicID) {
        return $api.delete(`/topics/${topicID}/visualization`);
    }
}