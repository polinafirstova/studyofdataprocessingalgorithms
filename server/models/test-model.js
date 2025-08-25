const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
    testType: {
        type: String,
        enum: ['topic', 'course'],
        required: true
    },
    entityID: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: 'testType === "topic" ? "Topic" : "Course"'
    },
    questions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question'
    }],
    testConfigID: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: 'testType === "topic" ? "TestConfigTopic" : "TestConfigCourse"'
    }
});

module.exports = mongoose.model('Test', testSchema);