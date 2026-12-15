const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const { requireAuth } = require('../middleware/auth');
const teamApplicationController = require('../controllers/teamApplicationController');

// Middleware для извлечения информации о пользователе
const extractUserInfo = (req, res, next) => {
  try {
    if (req.user) {
      // Определяем тип пользователя
      if (req.user.companyName) {
        // Это LegalEntity
        req.userId = req.user._id;
        req.userType = 'legal';
        req.userName = req.user.companyName;
        req.userEmail = req.user.email;
      } else {
        // Это User
        req.userId = req.user._id;
        req.userType = 'user';
        req.userName = req.user.name || req.user.username;
        req.userEmail = req.user.email;
      }
    }
    next();
  } catch (error) {
    console.error('Error in extractUserInfo:', error);
    next(error);
  }
};

// Публичные маршруты (не требуют авторизации)
router.get('/', teamController.getTeams);
router.get('/:id', teamController.getTeamById);

// Защищенные маршруты (требуют авторизации)
router.post('/', requireAuth, extractUserInfo, teamController.createTeam);
router.get('/user/teams', requireAuth, extractUserInfo, teamController.getUserTeams);

// ВАЖНО: Статические роуты должны быть ВЫШЕ динамических
// Роут для получения заявок пользователя
router.get('/user/applications', requireAuth, extractUserInfo, teamApplicationController.getUserApplications);

// Роуты для заявок в команды с параметром teamId
router.post('/:teamId/apply', requireAuth, extractUserInfo, teamApplicationController.applyToTeam);
router.get('/:teamId/applications/check', requireAuth, extractUserInfo, teamApplicationController.checkUserApplication);
router.get('/:teamId/applications', requireAuth, extractUserInfo, teamApplicationController.getTeamApplications);
router.put('/:teamId/applications/:applicationId/review', requireAuth, extractUserInfo, teamApplicationController.reviewApplication);

// Роут для получения участников команды (после динамических роутов)
router.get('/:teamId/members', teamController.getTeamMembers);

// Отзыв заявки (без teamId)
router.delete('/applications/:applicationId/withdraw', requireAuth, extractUserInfo, teamApplicationController.withdrawApplication);

module.exports = router;