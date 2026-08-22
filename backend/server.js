import app from './src/app.js';
import { ENV } from './src/config/env.js';
import { testDatabaseConnection, initializeDatabaseSchema } from './src/config/database.js';

const PORT = ENV.PORT || 5000;

async function startServer() {
  try {
    const isConnected = await testDatabaseConnection();
    if (isConnected) {
      console.log(`✅ [MySQL Database] Connected successfully to "${ENV.DB_NAME || 'ksr_findit'}" on ${ENV.DB_HOST || 'localhost'}:${ENV.DB_PORT || 3306}`);
      await initializeDatabaseSchema();
    } else {
      console.warn(`⚠️ [MySQL Database] Could not verify initial connection to MySQL database "${ENV.DB_NAME}". Please verify credentials in backend/.env`);
    }
  } catch (err) {
    console.warn(`⚠️ [MySQL Database] Connection check notice: ${err.message}. Ensure MySQL server is running and .env credentials are set.`);
  }

  app.listen(PORT, () => {
    console.log(`🚀 KSR-FindIt Backend API server running on http://localhost:${PORT}`);
    console.log(`🔒 Privacy-First Campus Lost & Found Engine active with official domain: ${ENV.COLLEGE_EMAIL_DOMAIN}`);
  });
}

startServer();
