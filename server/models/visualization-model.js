const mongoose = require('mongoose');

const visualizationSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true
    },
    functions: [{
        line: {
            type: Number,
            required: true
        },
        type: {
            type: String,
            enum: ['highlight', 'counter'],
            required: true
        },
        options: {
            firstElement: {
                type: String,
                required: false
            },
            secondElement: {
                type: String,
                required: false
            },
            color: {
                type: String,
                required: false
            },
            highlightType: {
                type: String,
                required: false
            },
            sortedCondition: {
                type: String,
                required: false
            }
        }
    }],
    topicID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Topic',
        required: true
    }
});

module.exports = mongoose.model('Visualization', visualizationSchema);