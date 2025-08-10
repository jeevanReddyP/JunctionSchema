const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctor.controller');

router.post('/doctors', doctorController.createDoctor);
router.get('/doctors/:id/patients', doctorController.getDoctorPatients);
router.get('/doctors/:id/consultations/count', doctorController.getConsultationsCount);
router.delete('/doctors/:id', doctorController.softDeleteDoctor);

module.exports = router;
