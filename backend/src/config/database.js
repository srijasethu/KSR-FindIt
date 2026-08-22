import mysql from 'mysql2/promise';
import { ENV } from './env.js';

let pool = null;

export const getDbPool = () => {
  if (!pool) {
    pool = mysql.createPool({
      host: ENV.DB_HOST || 'localhost',
      port: Number(ENV.DB_PORT) || 3306,
      user: ENV.DB_USER || 'root',
      password: ENV.DB_PASSWORD || '',
      database: ENV.DB_NAME || 'ksr_findit',
      waitForConnections: true,
      connectionLimit: 15,
      queueLimit: 0,
      charset: 'utf8mb4',
    });
  }
  return pool;
};

/**
 * Tests database connectivity using SELECT 1;
 */
export const testDatabaseConnection = async () => {
  const db = getDbPool();
  const [rows] = await db.query('SELECT 1 AS connected;');
  return rows && rows[0]?.connected === 1;
};

/**
 * Creates all required tables automatically if they do not exist
 */
export const initializeDatabaseSchema = async () => {
  const db = getDbPool();

  console.log('🔄 Initializing MySQL schema for database:', ENV.DB_NAME || 'ksr_findit');

  // 1. Users Table (UNIQUE(email) & UNIQUE(student_id))
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(128) NOT NULL,
      email VARCHAR(191) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      student_id VARCHAR(64) UNIQUE,
      department VARCHAR(128) DEFAULT 'General Engineering',
      role VARCHAR(32) NOT NULL DEFAULT 'USER',
      role_title VARCHAR(64) DEFAULT 'Student Member',
      avatar_url TEXT,
      trust_score VARCHAR(64) DEFAULT '⭐ Verified Student',
      items_returned INT DEFAULT 0,
      email_verified BOOLEAN DEFAULT TRUE,
      account_status VARCHAR(32) DEFAULT 'ACTIVE',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      last_login_at TIMESTAMP NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 2. Lost Reports Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS lost_reports (
      id VARCHAR(64) PRIMARY KEY,
      user_id VARCHAR(64) NOT NULL,
      user_name VARCHAR(128) NOT NULL,
      user_email VARCHAR(191) NOT NULL,
      item_name VARCHAR(255) NOT NULL,
      category VARCHAR(128) NOT NULL,
      public_image_url TEXT,
      public_description TEXT NOT NULL,
      location_label VARCHAR(255) NOT NULL,
      landmark_id VARCHAR(64) DEFAULT 'canteen',
      latitude DECIMAL(10, 8) NOT NULL,
      longitude DECIMAL(11, 8) NOT NULL,
      lost_date DATE NOT NULL,
      lost_time VARCHAR(32) NOT NULL,
      time_range VARCHAR(64),
      status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
      is_public BOOLEAN DEFAULT TRUE,
      resolution_type VARCHAR(64) NULL,
      resolved_reason VARCHAR(64) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      resolved_at TIMESTAMP NULL,
      deleted_at TIMESTAMP NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 3. Confidential Found Reports Table (100% PRIVATE)
  await db.query(`
    CREATE TABLE IF NOT EXISTS found_reports (
      id VARCHAR(64) PRIMARY KEY,
      finder_id VARCHAR(64) NOT NULL,
      finder_name VARCHAR(128) NOT NULL,
      finder_email VARCHAR(191) NOT NULL,
      item_name VARCHAR(255) NOT NULL,
      category VARCHAR(128) NOT NULL,
      private_image_url TEXT NOT NULL,
      private_description TEXT NOT NULL,
      secret_identifying_marks TEXT,
      location_label VARCHAR(255) NOT NULL,
      landmark_id VARCHAR(64) DEFAULT 'canteen',
      latitude DECIMAL(10, 8) NOT NULL,
      longitude DECIMAL(11, 8) NOT NULL,
      found_date DATE NOT NULL,
      found_time VARCHAR(32) NOT NULL,
      status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
      is_public BOOLEAN DEFAULT FALSE,
      linked_lost_report_id VARCHAR(64) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      resolved_at TIMESTAMP NULL,
      deleted_at TIMESTAMP NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 4. Matches Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS matches (
      id VARCHAR(64) PRIMARY KEY,
      lost_report_id VARCHAR(64) NOT NULL,
      found_report_id VARCHAR(64) NOT NULL,
      image_score INT DEFAULT 0,
      location_score INT DEFAULT 0,
      time_score INT DEFAULT 0,
      category_score INT DEFAULT 0,
      description_score INT DEFAULT 0,
      overall_score INT NOT NULL,
      match_strength VARCHAR(32) NOT NULL,
      status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
      distance_meters INT DEFAULT 0,
      location_summary VARCHAR(255),
      time_difference_text VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      selected_at TIMESTAMP NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 5. Conversations Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS conversations (
      id VARCHAR(64) PRIMARY KEY,
      match_id VARCHAR(64),
      lost_report_id VARCHAR(64) NOT NULL,
      found_report_id VARCHAR(64) NOT NULL,
      lost_item_name VARCHAR(255) NOT NULL,
      finder_id VARCHAR(64) NOT NULL,
      finder_name VARCHAR(128) NOT NULL,
      claimant_id VARCHAR(64) NOT NULL,
      claimant_name VARCHAR(128) NOT NULL,
      status VARCHAR(32) NOT NULL DEFAULT 'IN_PROGRESS',
      verification_rating VARCHAR(32) DEFAULT 'PENDING',
      verification_notes TEXT,
      handover_location_id VARCHAR(64) DEFAULT 'sec_office',
      handover_location_name VARCHAR(255) DEFAULT 'College Security Office (Main Gate)',
      handover_finder_confirmed BOOLEAN DEFAULT FALSE,
      handover_owner_confirmed BOOLEAN DEFAULT FALSE,
      handover_scheduled_time VARCHAR(64) DEFAULT 'Pending arrangement',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      last_message_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 6. Messages Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id VARCHAR(64) PRIMARY KEY,
      conversation_id VARCHAR(64) NOT NULL,
      sender_id VARCHAR(64) NOT NULL,
      sender_name VARCHAR(128) NOT NULL,
      text TEXT NOT NULL,
      is_verification_prompt BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      read_at TIMESTAMP NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 7. Notifications Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS notifications (
      id VARCHAR(64) PRIMARY KEY,
      user_id VARCHAR(64) NOT NULL,
      title VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      link VARCHAR(255) DEFAULT '/notifications',
      type VARCHAR(64) DEFAULT 'GENERAL',
      related_report_id VARCHAR(64),
      related_match_id VARCHAR(64),
      read_status BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      read_at TIMESTAMP NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 8. Verifications Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS verifications (
      id VARCHAR(64) PRIMARY KEY,
      match_id VARCHAR(64) NOT NULL,
      verified_by VARCHAR(64) NOT NULL,
      status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 9. Handovers Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS handovers (
      id VARCHAR(64) PRIMARY KEY,
      match_id VARCHAR(64) NOT NULL,
      handover_location VARCHAR(255) NOT NULL,
      status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
      finder_confirmed BOOLEAN DEFAULT FALSE,
      owner_confirmed BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      completed_at TIMESTAMP NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 10. Email Verification Tokens Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS email_verification_tokens (
      id VARCHAR(64) PRIMARY KEY,
      user_id VARCHAR(64) NOT NULL,
      token_hash VARCHAR(255) NOT NULL,
      expires_at TIMESTAMP NOT NULL,
      used_at TIMESTAMP NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // 11. Password Reset Tokens Table
  await db.query(`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id VARCHAR(64) PRIMARY KEY,
      user_id VARCHAR(64) NOT NULL,
      token_hash VARCHAR(255) NOT NULL,
      expires_at TIMESTAMP NOT NULL,
      used_at TIMESTAMP NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  console.log('✅ All 11 MySQL tables verified & initialized successfully!');
};
