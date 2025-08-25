const mongoose = require('mongoose');

const testResultSchema = new mongoose.Schema({
    testID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Test',
        required: true
    },
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    userAnswers: [{
        questionID: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        answer: {
            type: mongoose.Schema.Types.Mixed
        },
        score: {
            type: Number,
            default: 0,
            min: 0,
            max: 1
        },
        comment: {
            type: String
        }
    }],
    score: {
        type: Number,
        default: null
    },
    date: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['completed', 'in progress', 'cancelled'],
        default: 'in progress'
    }
});

module.exports = mongoose.model('TestResult', testResultSchema);