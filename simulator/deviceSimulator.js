const Device = require('./devices/Device');

const device1 = new Device('INF-001', 25.5, 82);
const device2 = new Device('INF-002', 40.0, 67);

async function displayTelemetry(data) {
    console.log('\nNew Telemetry Generated:');
    console.log(JSON.stringify(data, null, 2));

    try {
        const response = await fetch('http://localhost:5000/api/telemetry', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok && result.accepted) {
            console.log(`Successfully sent ${data.deviceId} telemetry to server.`);
        } else {
            console.log(`Telemetry rejected: ${JSON.stringify(result)}`);
        }

    } catch (error) {
        console.error('Unable to send telemetry:', error.message);
    }
}

device1.start(displayTelemetry);
device2.start(displayTelemetry);

// Demo controls
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('\nCommands:');
console.log('pause1  - Pause INF-001');
console.log('resume1 - Resume INF-001');
console.log('pause2  - Pause INF-002');
console.log('resume2 - Resume INF-002');
console.log('exit    - Stop simulator');

rl.on('line', (input) => {
    switch (input.trim()) {
        case 'pause1':
            device1.pause();
            break;

        case 'resume1':
            device1.resume(displayTelemetry);
            break;

        case 'pause2':
            device2.pause();
            break;

        case 'resume2':
            device2.resume(displayTelemetry);
            break;

        case 'exit':
            device1.pause();
            device2.pause();
            rl.close();
            process.exit(0);
            break;

        default:
            console.log('Invalid command');
    }
});