# MIoT Infusion Monitor

A real-time IoT-based infusion monitoring system that simulates medical infusion devices, collects telemetry through a REST API, and displays device readings on a live dashboard.

## Project Overview

The MIoT Infusion Monitor demonstrates how multiple infusion devices can be monitored independently through a centralized dashboard.

The system simulates two infusion devices, `INF-001` and `INF-002`. Each device periodically sends telemetry data to a Node.js backend. The dashboard retrieves the latest readings and displays the flow rate, battery percentage, last update time, and device status.

## Features

- Simulates two independent infusion devices.
- Generates telemetry every 5 seconds.
- Supports independent pause and resume operations.
- Provides REST API endpoints for telemetry submission and device monitoring.
- Validates incoming telemetry data.
- Rejects duplicate and older readings.
- Detects devices that have not reported data for 15 seconds.
- Displays live device readings through a dashboard that refreshes every 2 seconds.
- Retains the last successful readings when the API becomes unavailable.
- Automatically reconnects when the backend becomes available again.
- Displays timestamps in Indian Standard Time (IST).

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, JavaScript |
| Backend | Node.js, Express.js |
| API | REST API |
| Styling | CSS |
| Icons | Lucide React |
| Testing | PowerShell, REST API requests |

## Project Structure

```text
MIoT-Infusion-Monitor/
│
├── simulator/
│   ├── devices/
│   │   └── Device.js
│   ├── deviceSimulator.js
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   └── telemetryController.js
│   ├── routes/
│   │   └── telemetryRoutes.js
│   ├── services/
│   │   └── deviceService.js
│   ├── server.js
│   └── package.json
│
├── dashboard/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── screenshots/
│   ├── 01-startup.png
│   ├── 02-normal.png
│   ├── 03-device-paused.png
│   ├── 04-api-recovery.png
│   └── recordings/
│       ├── 04-api-failure-recovery.mp4
│       └── 05-device-pause-resume.mp4
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jerittajancy08-eng/MIoT-Infusion-Monitor.git
cd MIoT-Infusion-Monitor
```

### 2. Start the Backend Server

Open a terminal:

```bash
cd server
npm install
npm start
```

Backend runs at:

`http://localhost:5000`

### 3. Start the Dashboard

Open another terminal:

```bash
cd dashboard
npm install
npm run dev
```

Open the Vite URL displayed in the terminal, usually:

`http://localhost:5173`

### 4. Start the Device Simulator

Open another terminal:

```bash
cd simulator
npm install
npm start
```

The simulator begins generating and sending telemetry to the backend.

## Simulator Commands

The simulator supports the following commands:

| Command | Description |
|---|---|
| `pause1` | Pause INF-001 |
| `resume1` | Resume INF-001 |
| `pause2` | Pause INF-002 |
| `resume2` | Resume INF-002 |
| `exit` | Stop the simulator |

## API Endpoints

### POST `/api/telemetry`

Accepts telemetry data from the simulated devices.

Example request:

```json
{
  "deviceId": "INF-001",
  "recordedAt": "2026-12-10T10:30:00.000Z",
  "flowRateMlPerHour": 25.5,
  "batteryPercent": 82
}
```

### GET `/api/devices`

Returns the latest readings and dynamically calculated status of both devices.

### Device Status

| Status | Description |
|---|---|
| `waiting_for_data` | No telemetry received yet |
| `receiving_data` | Latest server update is less than 15 seconds old |
| `no_recent_data` | No new telemetry for 15 seconds or more |

## Screenshots

### 1. Startup

![Startup](screenshots/01-startup.png)

### 2. Normal Monitoring

![Normal Monitoring](screenshots/02-normal.png)

### 3. Device Paused

![Device Paused](screenshots/03-device-paused.png)

### 4. API Recovery

![API Recovery](screenshots/04-api-recovery.png)

## Demo Recordings

[▶ Watch Pause and resume Demo & API Failure and Recovery Demo](https://github.com/jerittajancy08-eng/MIoT-Infusion-Monitor/releases/tag/v1.0.0)
Both demonstration videos are available in the [v1.0.0 GitHub Release](https://github.com/jerittajancy08-eng/MIoT-Infusion-Monitor/releases/tag/v1.0.0).

1. **Device Pause and Resume:** Demonstrates independent device pausing, stale status detection, and recovery with fresh telemetry.
2. **API Failure and Recovery:** Demonstrates backend disconnection, retention of previous readings, and automatic reconnection.

## Sample API Requests

Start the backend at `http://localhost:5000` before running these PowerShell examples.

### 1. Submit Valid Telemetry

```powershell
$body = @{
    deviceId = "INF-001"
    recordedAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
    flowRateMlPerHour = 25.5
    batteryPercent = 82
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/telemetry" -Method Post -ContentType "application/json" -Body $body
```

Expected response: `accepted: True` for a newer reading.

### 2. Retrieve Device Readings

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/devices" -Method Get
```

### 3. Invalid Telemetry Example

```powershell
$body = @{
    deviceId = "INF-001"
    recordedAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
    flowRateMlPerHour = 25.5
    batteryPercent = 150
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/telemetry" -Method Post -ContentType "application/json" -Body $body
```

Expected response: HTTP 400 with a validation error.

## Testing and Validation

The following scenarios were tested:

- Valid telemetry submission.
- Invalid battery percentage.
- Negative flow rate.
- Invalid device ID.
- Invalid UTC timestamp.
- Duplicate timestamp rejection.
- Older timestamp rejection.
- Device stale-status detection.
- Device pause and resume.
- Backend API failure handling.
- Automatic API recovery.

All tested scenarios behaved as expected.

## Dashboard

The dashboard displays:

- Device ID
- Flow rate (mL/h)
- Battery percentage
- Last update time (IST)
- Device reporting status
- Backend connection status

## Important Note

This is an educational lab simulation project. It uses simulated infusion-device telemetry and is not intended for real-world medical use.

## Author

**Jeritta Jancy J**

GitHub: [jerittajancy08-eng](https://github.com/jerittajancy08-eng)
