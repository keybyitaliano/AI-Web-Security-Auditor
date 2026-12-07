const express = require('express');
const cors = require('cors');
require('dotenv').config();

const scanRoutes = require('./routes/scan.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/scan', scanRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Security Auditor Backend is running.' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
