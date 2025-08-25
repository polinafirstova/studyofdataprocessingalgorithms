import { makeAutoObservable } from 'mobx';
import VisualizationService from '../services/visualization-service';

export default class VisualizationStore {
    visualization = {};
    isLoading = false;

    constructor() {
        makeAutoObservable(this);
    }

    setVisualization(visualization) {
        this.visualization = visualization;
    }

    setLoading(bool) {
        this.isLoading = bool;
    }

    async getVisualizationByTopicID(topicID) {
        // this.setLoading(true);
        try {
            const response = await VisualizationService.getVisualizationByTopicID(topicID);
            this.setVisualization(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async getVisualizationByID(visualizationID) {
        // this.setLoading(true);
        try {
            const response = await VisualizationService.getVisualizationByID(visualizationID);
            this.setVisualization(response.data);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false);
        }
    }

    async createVisualization(topicID, code, functions) {
        // this.setLoading(true);
        try {
            const response = await VisualizationService.createVisualization(topicID, code, functions);
            this.setVisualization(response.data);
            return response.status === 201;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false);
        }
    }

    async updateVisualization(visualizationID, code, functions) {
        // this.setLoading(true);
        try {
            const response = await VisualizationService.updateVisualization(visualizationID, code, functions);
            this.setVisualization(response.data);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false);
        }
    }

    async deleteVisualization(topicID) {
        // this.setLoading(true);
        try {
            const response = await VisualizationService.deleteVisualization(topicID);
            this.setVisualization({});
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false);
        }
    }
}