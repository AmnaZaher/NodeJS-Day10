const mongoose = require('mongoose');
const students =  new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
    course: {
        type: String,
        required: true,
        enum: ['math', 'science', 'history', 'language']
    }
});

const stData = mongoose.model('Student', students);
module.exports = stData;