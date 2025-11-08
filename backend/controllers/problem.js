const Problem = require('../models/problem');

// Récupérer tous les problèmes
exports.allProblems = async (req, res) => {
try {
const problems = await Problem.find()
.select('title domain jiraTickets created updated')
.populate('createdBy', 'name email');
res.json(problems);
} catch (err) {
res.status(400).json({ error: 'Erreur lors de la récupération des problèmes.' });
}
};

// Ajouter un problème
exports.addProblem = async (req, res) => {
try {
const problem = new Problem(req.body);
if (req.auth) {
problem.createdBy = req.auth._id; // si authentifié
}
const savedProblem = await problem.save();
res.json({ message: 'Problème ajouté avec succès.', problem: savedProblem });
} catch (err) {
res.status(400).json({ error: 'Erreur lors de la création du problème.', details: err.message });
}
};

// Middleware : récupération du problème par son ID
exports.problemById = async (req, res, next, id) => {
try {
const problem = await Problem.findById(id)
.populate('createdBy', 'name email')
.populate('solutions.author', 'name email');
if (!problem) return res.status(404).json({ error: 'Problème introuvable.' });
req.problem = problem;
next();
} catch (err) {
res.status(400).json({ error: 'Erreur lors de la récupération du problème.' });
}
};

// Obtenir un seul problème
exports.getProblem = (req, res) => {
res.json(req.problem);
};

// Mettre à jour un problème
exports.updateProblem = async (req, res) => {
try {
let problem = req.problem;
const { title, domain, jiraTickets } = req.body;
    if (title) problem.title = title;
    if (domain) problem.domain = domain;
    if (jiraTickets) problem.jiraTickets = jiraTickets;

    problem.updated = Date.now();

    const updatedProblem = await problem.save();
    res.json({ message: 'Problème mis à jour avec succès.', problem: updatedProblem });
} catch (err) {
    res.status(400).json({ error: "Erreur lors de la mise à jour du problème." });
}
};

// Supprimer un problème
exports.deleteProblem = async (req, res) => {
try {
const problemId = req.problem._id;
const result = await Problem.deleteOne({ _id: problemId });
    if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'Problème introuvable.' });
    }

    res.json({ message: 'Problème supprimé avec succès.' });
} catch (err) {
    res.status(400).json({ error: 'Erreur lors de la suppression du problème.' });
}
};
