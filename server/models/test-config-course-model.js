const mongoose = require('mongoose');

const testConfigCourseSchema = new mongoose.Schema({
    courseID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    topicInclusions: [{
        topicID: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Topic',
            required: true
        },
        include: {
            type: Boolean,
            default: false
        }
    }],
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

module.exports = mongoose.model('TestConfigCourse', testConfigCourseSchema);