const express = require('express'); 
const router = express.Router();
const { requireSignin } = require('../middlewares/auth');
const uploadFile = require('../middlewares/uploadFile');

const {
  addSolution,
  getSolutionsByProblem,
  getSolution,
  getFile,
  updateSolution,
  deleteSolution
} = require('../controllers/solution');

// Ajouter une solution (texte et/ou fichier)
router.post('/add/:problemId', requireSignin, uploadFile.single('fichier'), addSolution);

// Récupérer toutes les solutions d’un problème
router.get('/by-problem/:problemId', requireSignin, getSolutionsByProblem);

// Récupérer une solution spécifique
router.get('/:solutionId', requireSignin, getSolution);

// Télécharger le fichier d’une solution
router.get('/file/:solutionId', requireSignin, getFile);

// Modifier une solution
router.put('/:solutionId', requireSignin, uploadFile.single('fichier'), updateSolution);

// Supprimer une solution
router.delete('/:solutionId', requireSignin, deleteSolution);

module.exports = router;
