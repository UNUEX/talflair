// routes/events.js
const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/eventsController');
const eventApplicationsController = require('../controllers/eventApplicationsController');
const { requireAuth } = require('../middleware/auth');

// Все роуты требуют авторизации
router.use(requireAuth);

// Получение ВСЕХ мероприятий (для всех авторизованных пользователей)
router.get('/', eventsController.getAllEvents);

router.get('/all-for-user', eventsController.getAllEventsForUser);

// Создание мероприятия
router.post('/', eventsController.createEvent);

// Получение мероприятий текущего пользователя (как организатора)
router.get('/my-events', eventsController.getOrganizerEvents);

// Получение мероприятий, на которые пользователь зарегистрирован (как участник)
router.get('/user/my-events', eventsController.getUserRegisteredEvents);

// Получение конкретного мероприятия
router.get('/:id', eventsController.getEventById);

// Проверка регистрации пользователя на мероприятие
router.get('/:id/check-registration', eventsController.checkUserRegistration);

// Обновление мероприятия
router.put('/:id', eventsController.updateEvent);

// Удаление мероприятия
router.delete('/:id', eventsController.deleteEvent);

// Регистрация на мероприятие
router.post('/:id/register', eventsController.registerForEvent);

// Публикация мероприятия
router.post('/:id/publish', eventsController.publishEvent);

// Заявки пользователя на мероприятия
router.get('/user/applications', eventApplicationsController.getUserEventApplications);

// Входящие заявки на мероприятия пользователя
router.get('/user/received-applications', eventApplicationsController.getReceivedEventApplications);

// Обработка заявки
router.put('/:eventId/applications/:applicationId/review', eventApplicationsController.reviewEventApplication);

// Отзыв заявки
router.delete('/applications/:applicationId/withdraw', eventApplicationsController.withdrawEventApplication);

module.exports = router;