const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patient.controller');

router.post('/patients', patientController.createPatient);
router.get('/patients/:id/doctors', patientController.getPatientDoctors);
router.get('/patients', patientController.getActiveMalePatients);
router.delete('/patients/:id', patientController.softDeletePatient);

module.exports = router;
