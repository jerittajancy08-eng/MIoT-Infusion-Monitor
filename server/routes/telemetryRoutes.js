const express = require('express');

const {
    postTelemetry,
    fetchDevices
} = require('../controllers/telemetryController');

const router = express.Router();

router.post('/telemetry', postTelemetry);
router.get('/devices', fetchDevices);

module.exports = router;