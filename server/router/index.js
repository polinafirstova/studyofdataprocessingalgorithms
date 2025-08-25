const express = require('express');
const router = express.Router();
module.exports = router

const userController = require('../controllers/user-controller');
const courseController = require('../controllers/course-controller');
const testConfigTopicController = require('../controllers/test-config-topic-controller');
const testConfigCourseController = require('../controllers/test-config-course-controller');
const testController = require('../controllers/test-controller');
const questionController = require('../controllers/question-controller');
const topicController = require('../controllers/topic-controller');
const progressController = require('../controllers/progress-controller');
const authMiddleware = require('../middlewares/auth-middleware');
const visualizationController = require('../controllers/visualization-controller')

router.post('/registration', userController.registration);
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.get('/refresh', userController.refresh);

router.get('/user', authMiddleware, userController.getUser)
router.get('/users', authMiddleware, userController.getAllUsers);
router.get('/user/:userID', authMiddleware, userController.getUserByID);
router.delete('/user/:userID', authMiddleware, userController.deleteUser);
router.put('/user/:userID', authMiddleware, userController.updateUser);

router.get('/courses', courseController.getAllCourses);
router.get('/courses/:courseID', courseController.getCourseByID);
router.get('/courses/:courseID/topics', courseController.getTopicsForCourse);
router.post('/courses', authMiddleware, courseController.createCourse);
router.put('/courses/:courseID', authMiddleware, courseController.updateCourse);
router.delete('/courses/:courseID', authMiddleware, courseController.deleteCourse);
router.put('/courses/:courseID/topics/order', authMiddleware, courseController.updateTopicOrder);

router.get('/topics/:topicID', authMiddleware, topicController.getTopicByID);

router.post('/courses/:courseID/topics', authMiddleware, topicController.createTopic);
router.put('/topics/:topicID', authMiddleware, topicController.updateTopic);
router.delete('/topics/:topicID', authMiddleware, topicController.deleteTopic);

router.get('/topics/:topicID/questions', authMiddleware, questionController.getQuestionsForTopic);
router.get('/questions/:questionID', authMiddleware, questionController.getQuestionByID);

router.post('/topics/:topicID/generate-questions', authMiddleware, questionController.generateQuestions);
router.post('/questions', authMiddleware, questionController.createQuestion);
router.put('/questions/:questionID', authMiddleware, questionController.updateQuestion);
router.delete('/questions/:questionID', authMiddleware, questionController.deleteQuestion);

router.post('/topics/:topicID/test-config', authMiddleware, testConfigTopicController.createTestConfigTopic);
router.get('/topics/:topicID/test-config', authMiddleware, testConfigTopicController.getTestConfigTopic);
router.put('/topics/:topicID/test-config/:testConfigTopicID', authMiddleware, testConfigTopicController.updateTestConfigTopic);
router.delete('/topics/:topicID/test-config/:testConfigTopicID', authMiddleware, testConfigTopicController.deleteTestConfigTopic);
router.post('/courses/:courseID/test-config', authMiddleware, testConfigCourseController.createTestConfigCourse);
router.get('/courses/:courseID/test-config', authMiddleware, testConfigCourseController.getTestConfigCourse);
router.put('/courses/:courseID/test-config/:testConfigCourseID', authMiddleware, testConfigCourseController.updateTestConfigCourse);
router.delete('/courses/:courseID/test-config/:testConfigCourseID', authMiddleware, testConfigCourseController.deleteTestConfigCourse);

router.post('/tests/:entityID', authMiddleware, testController.createTest);
router.get('/tests/:testID', authMiddleware, testController.getTestByID);
router.get('/tests/:testID/answers', authMiddleware, testController.getTestResultByTestID);
router.put('/tests/:testID', authMiddleware, testController.updateTestResult);
router.post('/tests/:testID/check', authMiddleware, testController.checkTest);
router.get('/tests/results/:entityID/:testType', authMiddleware, testController.getTestResultsByEntityIdAndType);
router.get('/tests/result/:testResultID', authMiddleware, testController.getTestResultByID);
router.put('/tests/result/:testResultID/scores', authMiddleware, testController.updateQuestionScores);

router.get('/progress/courses/:courseID', authMiddleware, progressController.getCourseProgress);
router.get('/progress/topics/:topicID', authMiddleware, progressController.getTopicProgress);
router.get('/progress/tests/:testResultID', authMiddleware, progressController.getTestProgress);
router.post('/progress/courses', authMiddleware, progressController.createCourseProgress);
router.post('/progress/topics', authMiddleware, progressController.createTopicProgress);
router.get('/progress/courses', authMiddleware, progressController.getAllCourseProgresses);
router.get('/progress/topics', authMiddleware, progressController.getAllTopicProgresses);
router.get('/progress/tests', authMiddleware, progressController.getAllTestProgresses);
router.get('/progress/tests/topic/:topicID', authMiddleware, progressController.getTestProgressByTopicID);
router.get('/progress/tests/course/:courseID', authMiddleware, progressController.getTestProgressByCourseID);

router.get('/visualizations/:visualizationID', authMiddleware, visualizationController.getVisualizationByID);
router.get('/topics/:topicID/visualization', authMiddleware, visualizationController.getVisualizationByTopicID);
router.post('/topics/:topicID/visualization', /*authMiddleware,*/ visualizationController.createVisualization);
router.put('/visualizations/:visualizationID', authMiddleware, visualizationController.updateVisualization);
router.delete('/topics/:topicID/visualization', authMiddleware, visualizationController.deleteVisualization);

module.exports = router;
