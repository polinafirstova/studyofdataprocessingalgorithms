const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    topics: [{
        topicID: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Topic'
        },
        order: {
            type: Number,
            required: true
        }
    }]
});

module.exports = mongoose.model('Course', courseSchema);
