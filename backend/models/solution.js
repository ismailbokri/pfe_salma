const mongoose = require('mongoose');

const solutionSchema = new mongoose.Schema({
texte: {
type: String,
trim: true
},
fichier: {
data: Buffer,
contentType: String,
filename: String
},
created: {
type: Date,
default: Date.now
},
problem: {
type: mongoose.Schema.Types.ObjectId,
ref: 'Problem',
required: true
},
postedBy: {
type: mongoose.Schema.Types.ObjectId,
ref: 'User',
required: true
}
});

module.exports = mongoose.model('Solution', solutionSchema);