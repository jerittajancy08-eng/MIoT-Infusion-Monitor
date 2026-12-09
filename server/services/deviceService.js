const DEVICE_IDS = ['INF-001', 'INF-002'];

const devices = {};

DEVICE_IDS.forEach(id => {
    devices[id] = {
        deviceId: id,
        recordedAt: null,
        lastUpdateAt: null,
        flowRateMlPerHour: null,
        batteryPercent: null
    };
});

function validateTelemetry(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return 'Request body must be a JSON object';
    }

    if (!DEVICE_IDS.includes(data.deviceId)) {
        return 'Invalid deviceId';
    }

    if (typeof data.recordedAt !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(data.recordedAt) ||
        !Number.isFinite(Date.parse(data.recordedAt))) {
        return 'recordedAt must be a valid UTC date-time ending in Z';
    }

    if (typeof data.flowRateMlPerHour !== 'number' ||
        !Number.isFinite(data.flowRateMlPerHour) ||
        data.flowRateMlPerHour < 0) {
        return 'flowRateMlPerHour must be a finite non-negative number';
    }

    if (!Number.isInteger(data.batteryPercent) ||
        data.batteryPercent < 0 ||
        data.batteryPercent > 100) {
        return 'batteryPercent must be an integer from 0 to 100';
    }

    return null;
}

function acceptTelemetry(data) {
    const device = devices[data.deviceId];

    if (device.recordedAt &&
        Date.parse(data.recordedAt) <= Date.parse(device.recordedAt)) {
        return false;
    }

    device.recordedAt = data.recordedAt;
    device.lastUpdateAt = new Date().toISOString();
    device.flowRateMlPerHour = data.flowRateMlPerHour;
    device.batteryPercent = data.batteryPercent;

    return true;
}

function getDevices() {
    return DEVICE_IDS.map(id => {
        const device = devices[id];

        let status = 'waiting_for_data';

        if (device.lastUpdateAt) {
            const elapsed = Date.now() - Date.parse(device.lastUpdateAt);

            status = elapsed >= 15000
                ? 'no_recent_data'
                : 'receiving_data';
        }

        return { ...device, status };
    });
}

module.exports = {
    validateTelemetry,
    acceptTelemetry,
    getDevices
};