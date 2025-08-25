const VisualizationModel = require('../models/visualization-model');
const ApiError = require('../exceptions/api-error');

class VisualizationService {

    async getVisualizationByTopicID(topicID) {
        const visualization = await VisualizationModel.findOne({ topicID });
        return visualization;
    }

    async getVisualizationByID(visualizationID) {
        const visualization = await VisualizationModel.findById(visualizationID);
        if (!visualization) {
            throw ApiError.NotFound(`Визуализация с ID ${visualizationID} не найдена`);
        }
        return visualization;
    }

    async createVisualization(topicID, code, functions) {
        const visualization = await VisualizationModel.create({ topicID, code, functions });
        return visualization;
    }

    async updateVisualization(visualizationID, code, functions) {
        console.log('functions', functions)
        const visualization = await VisualizationModel.findByIdAndUpdate(visualizationID, { code, functions }, { new: true });
        if (!visualization) {
            throw ApiError.NotFound(`Визуализация с ID ${visualizationID} не найдена`);
        }
        return visualization;
    }

    async deleteVisualization(visualizationID) {
        const visualization = await VisualizationModel.findByIdAndDelete(visualizationID);
        if (!visualization) {
            throw ApiError.NotFound(`Визуализация с ID ${visualizationID} не найдена`);
        }
    }
}

module.exports = new VisualizationService();