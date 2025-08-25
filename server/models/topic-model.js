const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    courseID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    questions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question'
    }],
    visualizationID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Visualization',
        required: false
    }
});

module.exports = mongoose.model('Topic', topicSchema);