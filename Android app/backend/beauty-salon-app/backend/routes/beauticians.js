
const express = require('express');
const beauticiansController = require('../controllers/beauticiansController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', beauticiansController.getBeauticians);
router.get('/:id', beauticiansController.getBeautician);
router.post('/', authMiddleware, beauticiansController.addBeautician);

module.exports = router;
