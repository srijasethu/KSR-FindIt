import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET || 'ksr_findit_jwt_super_secret_key_2026',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Real MySQL Database Configuration
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: Number(process.env.DB_PORT) || 3306,
  DB_USER: process.env.DB_USER || 'root',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_NAME: process.env.DB_NAME || 'ksr_findit',

  // Official College Domain - @ksrce.ac.in
  COLLEGE_EMAIL_DOMAIN: process.env.COLLEGE_EMAIL_DOMAIN || 'ksrce.ac.in',
  COLLEGE_EMAIL_DOMAINS: (process.env.COLLEGE_EMAIL_DOMAINS || 'ksrce.ac.in')
    .split(',')
    .map((d) => d.trim().toLowerCase()),
};
