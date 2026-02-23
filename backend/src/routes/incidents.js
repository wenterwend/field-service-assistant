const express = require('express');
const incidentController = require('../controllers/incidentController');

const router = express.Router();

router.post('/', incidentController.createIncident);
router.get('/', incidentController.getAllIncidents);
router.get('/:id', incidentController.getIncidentById);

module.exports = router;
