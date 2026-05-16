const express = require('express');
const router = express.Router();
const { getQuizzes, getQuizById, createQuiz, submitQuizResult, getLeaderboard } = require('../controllers/quizController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(getQuizzes)
  .post(protect, admin, createQuiz);

router.get('/leaderboard/all', getLeaderboard);

router.route('/:id')
  .get(getQuizById);

router.post('/:id/submit', protect, submitQuizResult);

module.exports = router;
