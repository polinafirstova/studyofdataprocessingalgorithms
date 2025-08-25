const mongoose = require('mongoose');

const progressCourseSchema = new mongoose.Schema({
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User ',
        required: true
    },
    courseID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    score: {
        type: Number,
        default: null
    }
});

module.exports = mongoose.model('ProgressCourse', progressCourseSchema);
