//routes/ProjectRoutes
const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { requireAuth } = require('../middleware/auth');

// Получить все проекты (публичный доступ)
router.get('/', projectController.getAllProjects);

// Получить проект по ID (публичный доступ)
router.get('/:id', projectController.getProjectById);

// Защищенные маршруты (требуется авторизация)
router.post('/', requireAuth, projectController.createProject);
router.put('/:id', requireAuth, projectController.updateProject);
router.delete('/:id', requireAuth, projectController.deleteProject);

router.put('/:id/complete', requireAuth, projectController.completeProject);

// Получить проекты пользователя
router.get('/user/my-projects', requireAuth, projectController.getUserProjects);

// Подать заявку на проект
router.post('/:id/apply', requireAuth, projectController.applyToProject);

// Получить заявки пользователя
router.get('/user/applications', requireAuth, projectController.getUserApplications);

// Новые маршруты для управления заявками
router.get('/:projectId/applications', requireAuth, projectController.getProjectApplications);
router.put('/:projectId/applications/:applicationId/review', requireAuth, projectController.reviewApplication);

module.exports = router;