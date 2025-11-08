const mongoose = require('mongoose');
const { title } = require('process');

const problemSchema = new mongoose.Schema({
       title: {
        type: String,
        required: true,
        trim: true
    },
    domain: {
        type: String,
        required: true,
        enum: ['GA', 'Paie', 'Other'], // tu peux adapter la liste selon tes besoins
        trim: true
    },
    created: {
        type: Date,
        default: Date.now
    },
    jiraTickets: [{
        type: String,
        trim: true
    }],
    solution: {
        type: String,
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    updated: Date
});

// Middleware pour mettre à jour 'updated' à chaque modification
problemSchema.pre('save', function (next) {
    this.updated = Date.now();
    next();
});


module.exports = mongoose.model('Problem', problemSchema);