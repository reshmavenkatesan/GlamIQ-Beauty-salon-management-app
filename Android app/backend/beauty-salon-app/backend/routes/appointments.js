const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/book', authMiddleware, appointmentController.bookAppointment);
router.get('/user/:userId', authMiddleware, appointmentController.getUserAppointments);
router.get('/', authMiddleware, appointmentController.getAllAppointments);
router.put('/:id', authMiddleware, appointmentController.cancelAppointment);
router.delete('/:id', authMiddleware, appointmentController.cancelAppointment);

module.exports = router;