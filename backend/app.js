require('dotenv').config();
const express = require('express');
const cors = require('cors');
const incidentRoutes = require('./src/routes/incidents');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/incidents', incidentRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: err.message });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});