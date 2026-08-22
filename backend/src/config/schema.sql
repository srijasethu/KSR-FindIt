-- ==============================================================================
-- KSR-FindIt: Complete Production SQL Database Schema (MySQL & PostgreSQL Ready)
-- ==============================================================================

-- 1. USERS TABLE (Enforces UNIQUE(email) & UNIQUE(student_id))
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
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_student_id ON users(student_id);

-- 2. PUBLIC LOST REPORTS TABLE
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
  deleted_at TIMESTAMP NULL,
  CONSTRAINT fk_lost_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_lost_status ON lost_reports(status);
CREATE INDEX idx_lost_category ON lost_reports(category);
CREATE INDEX idx_lost_date ON lost_reports(lost_date);
CREATE INDEX idx_lost_location ON lost_reports(latitude, longitude);

-- 3. CONFIDENTIAL FOUND REPORTS TABLE (100% PRIVATE)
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
  deleted_at TIMESTAMP NULL,
  CONSTRAINT fk_found_finder FOREIGN KEY (finder_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_found_status ON found_reports(status);
CREATE INDEX idx_found_category ON found_reports(category);
CREATE INDEX idx_found_date ON found_reports(found_date);
CREATE INDEX idx_found_location ON found_reports(latitude, longitude);

-- 4. 5-FACTOR MATCHES TABLE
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
  selected_at TIMESTAMP NULL,
  CONSTRAINT fk_match_lost FOREIGN KEY (lost_report_id) REFERENCES lost_reports(id) ON DELETE CASCADE,
  CONSTRAINT fk_match_found FOREIGN KEY (found_report_id) REFERENCES found_reports(id) ON DELETE CASCADE
);

CREATE INDEX idx_matches_lost ON matches(lost_report_id);
CREATE INDEX idx_matches_found ON matches(found_report_id);
CREATE INDEX idx_matches_status ON matches(status);

-- 5. CONVERSATIONS TABLE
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
  last_message_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_conv_finder FOREIGN KEY (finder_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_conv_claimant FOREIGN KEY (claimant_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 6. MESSAGES TABLE
CREATE TABLE IF NOT EXISTS messages (
  id VARCHAR(64) PRIMARY KEY,
  conversation_id VARCHAR(64) NOT NULL,
  sender_id VARCHAR(64) NOT NULL,
  sender_name VARCHAR(128) NOT NULL,
  text TEXT NOT NULL,
  is_verification_prompt BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read_at TIMESTAMP NULL,
  CONSTRAINT fk_msg_conv FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  CONSTRAINT fk_msg_sender FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_messages_conv ON messages(conversation_id);

-- 7. NOTIFICATIONS TABLE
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
  read_at TIMESTAMP NULL,
  CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_notif_user ON notifications(user_id);

-- 8. EMAIL VERIFICATION & PASSWORD RESET TOKENS
CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  token_hash VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pwd_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
