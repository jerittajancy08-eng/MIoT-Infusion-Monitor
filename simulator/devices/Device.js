class Device {
    constructor(deviceId, flowRate, battery) {
        this.deviceId = deviceId;
        this.flowRate = flowRate;
        this.battery = battery;
        this.isRunning = true;
        this.interval = null;
    }

    generateTelemetry() {
        return {
            deviceId: this.deviceId,
            recordedAt: new Date().toISOString(),
            flowRateMlPerHour: this.flowRate,
            batteryPercent: this.battery
        };
    }

    start(callback) {
        if (this.isRunning && this.interval) return;

        this.isRunning = true;

        callback(this.generateTelemetry());

        this.interval = setInterval(() => {
            if (this.isRunning) {
                callback(this.generateTelemetry());
            }
        }, 5000);
    }

    pause() {
        this.isRunning = false;
        clearInterval(this.interval);
        this.interval = null;

        console.log(`${this.deviceId} paused.`);
    }

    resume(callback) {
        if (this.isRunning) return;

        console.log(`${this.deviceId} resumed.`);
        this.start(callback);
    }
}

module.exports = Device;