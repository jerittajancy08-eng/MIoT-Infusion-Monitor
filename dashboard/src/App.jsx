import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import './App.css';

const API_URL = 'http://localhost:5000/api/devices';

const initialDevices = ['INF-001', 'INF-002'].map(deviceId => ({
  deviceId,
  recordedAt: null,
  lastUpdateAt: null,
  flowRateMlPerHour: null,
  batteryPercent: null,
  status: 'waiting_for_data'
}));

function App() {
  const [devices, setDevices] = useState(initialDevices);
  const [connectionError, setConnectionError] = useState(false);
  const [lastFetched, setLastFetched] = useState(null);

  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('API unavailable');
        }

        const data = await response.json();

        setDevices(data.devices);
        setConnectionError(false);
        setLastFetched(new Date());
      } catch (error) {
        console.error('Dashboard connection error:', error);
        setConnectionError(true);
      }
    };

    fetchDevices();

    const interval = setInterval(fetchDevices, 2000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (timestamp) => {
    if (!timestamp) return '—';

    return new Date(timestamp).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Kolkata',
      timeZoneName: 'short'
    });
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'receiving_data':
        return 'Receiving data';
      case 'no_recent_data':
        return 'No recent data';
      default:
        return 'Waiting for data';
    }
  };

  // Dynamic explanation for the current testing scenario
  const getScenarioMessage = () => {
    if (connectionError) {
      return lastFetched
        ? `Last successful refresh at ${formatTime(lastFetched)}`
        : 'Waiting for API connection.';
    }

    if (devices.every(
      device => device.status === 'waiting_for_data'
    )) {
      return 'Both devices appear before the first telemetry message.';
    }

    const staleDevice = devices.find(
      device => device.status === 'no_recent_data'
    );

    if (staleDevice) {
      return `After 15 seconds without a new reading, ${staleDevice.deviceId} retains its last values.`;
    }

    if (devices.every(
      device => device.status === 'receiving_data'
    )) {
      return 'Each card updates independently. The dashboard refreshes every 2 seconds.';
    }

    return 'Device readings and connection status update automatically.';
  };

  const renderDevice = (device) => (
    <article
      className={`device-card ${device.status}`}
      key={device.deviceId}
    >
      <div className="device-header">
        <h3>{device.deviceId}</h3>

        <span className={`status-badge ${device.status}`}>
          {getStatusLabel(device.status)}
        </span>
      </div>

      <div className="device-metrics">
        <div>
          <span>Flow rate</span>
          <div>
            <strong>
  {device.flowRateMlPerHour !== null
    ? Number(device.flowRateMlPerHour).toFixed(1)
    : '—'}
</strong>

            {device.flowRateMlPerHour !== null && (
              <small>mL/h</small>
            )}
          </div>
        </div>

        <div>
          <span>Battery</span>
          <strong>
            {device.batteryPercent ?? '—'}
            {device.batteryPercent !== null ? '%' : ''}
          </strong>
        </div>
      </div>

      <div className="device-update">
        <span>Last update</span>
        <strong>{formatTime(device.lastUpdateAt)}</strong>
      </div>
    </article>
  );

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">+</div>
          <h1>vTitan MIoT</h1>
        </div>

        <span className="simulation-label">
          Lab simulation
        </span>
      </header>

      <main className="monitor-panel">
        <div className="panel-heading">
          <div>
            <h2>Infusion monitors</h2>
            <p>2 configured devices</p>
          </div>

          <div className={`api-status ${connectionError ? 'offline' : ''}`}>
            <span className="status-dot"></span>
            {connectionError ? 'API unreachable' : 'API connected'}
          </div>
        </div>

        {connectionError && (
          <div className="error-banner">
            <strong>
              Dashboard connection unavailable. Retrying automatically.
            </strong>

            <RefreshCw
              size={16}
              className="refresh-icon"
            />
          </div>
        )}

        <div className="device-grid">
          {devices.map(renderDevice)}
        </div>

        {/* Scenario description */}
        <p className="scenario-message">
          {getScenarioMessage()}
        </p>
      </main>
    </div>
  );
}

export default App;