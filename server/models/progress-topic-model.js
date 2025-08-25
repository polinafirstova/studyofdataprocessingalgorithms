const mongoose = require('mongoose');

const progressTopicSchema = new mongoose.Schema({
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User ',
        required: true
    },
    topicID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Topic',
        required: false
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model('ProgressTopic', progressTopicSchema);
