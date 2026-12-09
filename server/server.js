const express = require('express');
const cors = require('cors');

const telemetryRoutes = require('./routes/telemetryRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', telemetryRoutes);

app.get('/', (req, res) => {
    res.send('MIoT Infusion Monitor API is running');
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`MIoT Server running at http://localhost:${PORT}`);
});