const express = require('express');
const {
addProblem,
allProblems,
getProblem,
updateProblem,
deleteProblem,
problemById
} = require('../controllers/problem');
const { requireSignin } = require('../middlewares/auth');

const router = express.Router();

router.get('/all', requireSignin, allProblems);
router.post('/', requireSignin, addProblem);
router.get('/:problemId', requireSignin, getProblem);
router.put('/:problemId', requireSignin, updateProblem);
router.delete('/:problemId', requireSignin, deleteProblem);

// Paramètre : charger automatiquement le problème
router.param('problemId', problemById);

module.exports = router;