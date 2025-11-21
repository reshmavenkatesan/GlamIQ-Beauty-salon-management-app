const express = require('express');
const serviceController = require('../controllers/serviceController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', serviceController.getServices);
router.post('/', authMiddleware, serviceController.addService);
router.delete('/:id', authMiddleware, serviceController.deleteService);

module.exports = router;