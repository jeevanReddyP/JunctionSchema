const express = require('express');
const router = express.Router();
const consultationController = require('../controllers/consultation.controller');

router.post('/consultations', consultationController.createConsultation);
router.get('/consultations/recent', consultationController.getRecentConsultations);

module.exports = router;
