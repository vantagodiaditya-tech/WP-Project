const Quiz = require('../models/Quiz');
const Result = require('../models/Result');

// @desc    Get all quizzes
// @route   GET /api/quizzes
// @access  Public
const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate('createdBy', 'name');
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single quiz
// @route   GET /api/quizzes/:id
// @access  Public
const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (quiz) {
      res.json(quiz);
    } else {
      res.status(404).json({ message: 'Quiz not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a quiz
// @route   POST /api/quizzes
// @access  Private/Admin
const createQuiz = async (req, res) => {
  const { title, description, category, difficulty, timeLimit, questions } = req.body;

  try {
    const quiz = new Quiz({
      title,
      description,
      category,
      difficulty,
      timeLimit,
      questions,
      createdBy: req.user._id
    });

    const createdQuiz = await quiz.save();
    res.status(201).json(createdQuiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit quiz result
// @route   POST /api/quizzes/:id/submit
// @access  Private
const submitQuizResult = async (req, res) => {
  const { score, timeTaken } = req.body;
  
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const result = new Result({
      user: req.user._id,
      quiz: quiz._id,
      score,
      totalQuestions: quiz.questions.length,
      timeTaken
    });

    await result.save();
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get leaderboards
// @route   GET /api/quizzes/leaderboard/all
// @access  Public
const getLeaderboard = async (req, res) => {
  try {
    const results = await Result.find()
      .populate('user', 'name')
      .populate('quiz', 'title')
      .sort({ score: -1, timeTaken: 1 })
      .limit(50);
      
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getQuizzes, getQuizById, createQuiz, submitQuizResult, getLeaderboard };
