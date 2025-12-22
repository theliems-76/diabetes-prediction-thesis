const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const authMiddleware = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.use(authMiddleware, authorizeRoles('DOCTOR', 'ADMIN'));

router.get('/patients', doctorController.getAllPatients);
router.get('/patients/:id', doctorController.getPatientHistory); // Chú ý :id

module.exports = router;