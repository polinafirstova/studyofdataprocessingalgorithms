const VisualizationService = require('../services/visualization-service');
const TopicService = require('../services/topic-service');

class VisualizationController {
    async getVisualizationByTopicID(req, res, next) {
        try {
            const { topicID } = req.params;
            const visualization = await VisualizationService.getVisualizationByTopicID(topicID);
            if (!visualization) {
                return res.status(404).json({ message: 'Визуализация не найдена для этой темы' });
            }
            return res.json(visualization);
        } catch (e) {
            next(e);
        }
    }

    async getVisualizationByID(req, res, next) {
        try {
            const { visualizationID } = req.params;
            const visualization = await VisualizationService.getVisualizationByID(visualizationID);
            if (!visualization) {
                return res.status(404).json({ message: 'Визуализация не найдена' });
            }
            return res.json(visualization);
        } catch (e) {
            next(e);
        }
    }

    async createVisualization(req, res, next) {
        try {
            const { topicID } = req.params;
            const { code, functions } = req.body;

            const visualization = await VisualizationService.createVisualization(topicID, code, functions);

            const topic = await TopicService.getTopicByID(topicID);

            if (!topic) {
                return res.status(404).json({ message: 'Тема не найдена' });
            }

            const { title, content } = topic;

            await TopicService.updateTopic(topicID, title, content, visualization._id);

            return res.status(201).json(visualization);
        } catch (e) {
            next(e);
        }
    }

    async updateVisualization(req, res, next) {
        try {
            const { visualizationID } = req.params;
            const { code, functions } = req.body;

            const updatedVisualization = await VisualizationService.updateVisualization(visualizationID, code, functions);
            if (!updatedVisualization) {
                return res.status(404).json({ message: 'Визуализация не найдена' });
            }
            return res.json(updatedVisualization);
        } catch (e) {
            next(e);
        }
    }

    async deleteVisualization(req, res, next) {
        try {
            const { topicID } = req.params;

            const topic = await TopicService.getTopicByID(topicID);

            if (!topic) {
                return res.status(404).json({ message: 'Тема не найдена' });
            }

            const { title, content } = topic;

            const visualization = await VisualizationService.getVisualizationByTopicID(topicID);

            if (!visualization) {
                return res.status(404).json({ message: 'Визуализация не найдена для этой темы' });
            }
            const { _id: visualizationID } = visualization;

            await VisualizationService.deleteVisualization(visualizationID);

            await TopicService.updateTopic(topicID, title, content, null);

            return res.json({ message: 'Визуализация успешно удалена' });
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new VisualizationController();