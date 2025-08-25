const mongoose = require('mongoose');

const testConfigTopicSchema = new mongoose.Schema({
    topicID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Topic',
        required: true
    },
    questionTypeDistribution: {
        "single-choice": {
            min: {
                type: Number,
                default: 0,
                min: 0
            },
            max: {
                type: Number,
                default: null,
                min: 0
            }
        },
        "multiple-choice": {
            min: {
                type: Number,
                default: 0,
                min: 0
            },
            max: {
                type: Number,
                default: null,
                min: 0
            }
        },
        "open-ended": {
            min: {
                type: Number,
                default: 0,
                min: 0
            },
            max: {
                type: Number,
                default: null,
                min: 0
            }
        }
    },
    totalQuestions: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    }
});

module.exports = mongoose.model('TestConfigTopic', testConfigTopicSchema);