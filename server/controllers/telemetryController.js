const {
    validateTelemetry,
    acceptTelemetry,
    getDevices
} = require('../services/deviceService');

function postTelemetry(req, res) {
    const error = validateTelemetry(req.body);

    if (error) {
        return res.status(400).json({ error });
    }

    const accepted = acceptTelemetry(req.body);

    return res.status(200).json({ accepted });
}

function fetchDevices(req, res) {
    return res.status(200).json({
        devices: getDevices()
    });
}

module.exports = {
    postTelemetry,
    fetchDevices
};