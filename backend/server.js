require('dotenv').config();
const app = require('./src/app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Page Pulse Backend API listening on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`📡 Audit Endpoint: http://localhost:${PORT}/api/audit`);
  console.log(`🏥 Health Check:   http://localhost:${PORT}/api/health`);
});
