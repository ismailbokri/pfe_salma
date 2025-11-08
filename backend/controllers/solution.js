const Solution = require('../models/solution');

exports.addSolution = async (req, res) => {
try {
const { text } = req.body;
const { problemId } = req.params;
const solution = new Solution({
text,
problem: problemId,
postedBy: req.auth._id
});
    if (req.file) {
        solution.fichier.data = req.file.buffer;
        solution.fichier.contentType = req.file.mimetype;
        solution.fichier.originalName = req.file.originalname;
    }

    await solution.save();
    res.json({ message: 'Solution ajoutée avec succès.' });
} catch (err) {
    console.error('Erreur ajout solution:', err);
    res.status(400).json({ error: 'Erreur lors de l\'ajout de la solution.' });
}
};

exports.getSolutionsByProblem = async (req, res) => {
try {
const solutions = await Solution.find({ problem: req.params.problemId })
.populate('postedBy', 'name email')
.sort({ created: -1 });
    res.json(solutions);
} catch (err) {
    res.status(400).json({ error: 'Erreur lors de la récupération des solutions.' });
}
};

exports.getSolution = async (req, res) => {
try {
const solution = await Solution.findById(req.params.solutionId)
.populate('postedBy', 'name email')
.populate('problem', 'title domain');
    if (!solution) {
        return res.status(404).json({ error: 'Solution introuvable.' });
    }

    res.json(solution);
} catch (error) {
    console.error('Erreur getSolution:', error);
    res.status(400).json({ error: 'Erreur lors de la récupération de la solution.' });
}
};

exports.getFile = async (req, res) => {
try {
const solution = await Solution.findById(req.params.solutionId);
if (!solution || !solution.fichier || !solution.fichier.data) {
return res.status(404).json({ error: 'Fichier introuvable.' });
}
    res.set('Content-Type', solution.fichier.contentType);
    res.set('Content-Disposition', `attachment; filename="${solution.fichier.originalName}"`);
    res.send(solution.fichier.data);
} catch (err) {
    res.status(400).json({ error: 'Erreur lors de la récupération du fichier.' });
}
};

exports.updateSolution = async (req, res) => {
try {
const solution = await Solution.findById(req.params.solutionId);
    if (!solution) {
        return res.status(404).json({ error: 'Solution introuvable.' });
    }

    if (solution.postedBy.toString() !== req.auth._id.toString()) {
        return res.status(403).json({ error: 'Non autorisé à modifier cette solution.' });
    }

    if (req.body.text) {
        solution.text = req.body.text;
    }

    if (req.file) {
        solution.fichier.data = req.file.buffer;
        solution.fichier.contentType = req.file.mimetype;
        solution.fichier.originalName = req.file.originalname;
    }

    await solution.save();
    res.json({ message: 'Solution mise à jour avec succès.' });
} catch (err) {
    console.error('Erreur updateSolution:', err);
    res.status(400).json({ error: 'Erreur lors de la mise à jour de la solution.' });
}
};

exports.deleteSolution = async (req, res) => {
try {
const solution = await Solution.findById(req.params.solutionId);
    if (!solution) {
        return res.status(404).json({ error: 'Solution introuvable.' });
    }

    if (solution.postedBy.toString() !== req.auth._id.toString()) {
        return res.status(403).json({ error: 'Non autorisé à supprimer cette solution.' });
    }

    await solution.deleteOne();
    res.json({ message: 'Solution supprimée avec succès.' });
} catch (error) {
    console.error('Erreur deleteSolution:', error);
    res.status(400).json({ error: 'Erreur lors de la suppression de la solution.' });
}
};