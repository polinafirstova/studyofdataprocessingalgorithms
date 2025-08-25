const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    },
    options: [{
        text: String,
        isCorrect: Boolean
    }],
    topicID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Topic',
        required: true
    },
    questionType: {
        type: String,
        enum: ['single-choice', 'multiple-choice', 'open-ended'],
        required: true
    }
});

module.exports = mongoose.model('Question', questionSchema);
