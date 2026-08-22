const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// Create MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ksr_findit_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Promise-based wrapper for async/await usage across controllers and models
const db = pool.promise();

// Function to verify connection health on startup
const checkDbConnection = async () => {
  try {
    const connection = await db.getConnection();
    console.log(`[Database] Connected successfully to MySQL database "${process.env.DB_NAME || 'ksr_findit_db'}"`);
    connection.release();
  } catch (error) {
    console.warn(`[Database] Connection warning: Unable to connect to MySQL database "${process.env.DB_NAME || 'ksr_findit_db'}". Error: ${error.message}`);
  }
};

module.exports = {
  db,
  checkDbConnection,
};
