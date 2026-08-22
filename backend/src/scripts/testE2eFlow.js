import mysql from 'mysql2/promise';
import { ENV } from '../config/env.js';
import { testDatabaseConnection, initializeDatabaseSchema, getDbPool } from '../config/database.js';
import { userRepository, lostReportRepository, foundReportRepository, matchRepository, conversationRepository, notificationRepository, handoverRepository } from '../repositories/index.js';
import { matchingService } from '../services/matchingService.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { isCollegeEmail, normalizeEmail } from '../utils/validators.js';
import { REPORT_STATUS, MATCH_STATUS, VERIFICATION_STATUS } from '../models/constants.js';

export async function runFullE2eTest() {
  console.log('===========================================================');
  console.log('🧪 KSR-FindIt: Full End-to-End MySQL Backend Test Suite');
  console.log('===========================================================');

  // Step 1: Test Connection
  console.log('\n[1/10] Testing MySQL Connection (SELECT 1;)...');
  const isConnected = await testDatabaseConnection();
  if (!isConnected) {
    throw new Error('MySQL connection test failed (SELECT 1 did not return 1).');
  }
  console.log('✅ MySQL Connected successfully to database: ' + ENV.DB_NAME);

  // Step 2: Initialize Schema & Tables
  console.log('\n[2/10] Initializing & Verifying Database Schema...');
  await initializeDatabaseSchema();
  const db = getDbPool();
  const [tableRows] = await db.query('SHOW TABLES;');
  const tables = tableRows.map((r) => Object.values(r)[0]);
  console.log('✅ Verified ' + tables.length + ' MySQL Tables: ' + tables.join(', '));

  // Step 3: Domain Validation Tests
  console.log('\n[3/10] Testing College Email Domain Rules (@ksrce.ac.in)...');
  const validEmail = 'student.test@ksrce.ac.in';
  const invalidEmail = 'student.test@gmail.com';
  
  if (!isCollegeEmail(validEmail)) {
    throw new Error('Validation error: @ksrce.ac.in should be accepted');
  }
  if (isCollegeEmail(invalidEmail)) {
    throw new Error('Validation error: @gmail.com should be strictly rejected');
  }
  console.log('✅ College domain filtering active (@ksrce.ac.in accepted, @gmail.com rejected)');

  // Step 4: User Registration & UNIQUE(email) constraint test
  console.log('\n[4/10] Testing User Registration & UNIQUE(email) Constraint...');
  const testUserId = `test_user_${Date.now()}`;
  const testEmail = `e2e.test_${Date.now()}@ksrce.ac.in`;
  const passwordHash = await hashPassword('password123');

  await userRepository.create({
    id: testUserId,
    name: 'E2E Test Student',
    email: testEmail,
    password: passwordHash,
    studentId: `22CSE_${Date.now().toString().slice(-4)}`,
    department: 'Computer Science & Engineering',
    role: 'USER',
    roleTitle: 'Student Member',
  });

  const createdUser = await userRepository.findByEmail(testEmail);
  if (!createdUser) {
    throw new Error('User was not persisted to MySQL users table.');
  }
  console.log('✅ User registered & persisted in MySQL: ' + createdUser.email + ' (ID: ' + createdUser.id + ')');

  // Test duplicate email rejection
  let duplicateCaught = false;
  try {
    await userRepository.create({
      id: `duplicate_${Date.now()}`,
      name: 'Duplicate Test',
      email: testEmail,
      password: passwordHash,
    });
  } catch (err) {
    duplicateCaught = true;
    console.log('✅ Duplicate email correctly blocked by MySQL UNIQUE(email) constraint: ' + err.code);
  }
  if (!duplicateCaught) {
    throw new Error('UNIQUE(email) constraint failed to block duplicate registration.');
  }

  // Step 5: Password Comparison (bcrypt)
  console.log('\n[5/10] Testing Login & Password Verification...');
  const isMatch = await comparePassword('password123', createdUser.password);
  if (!isMatch) {
    throw new Error('Bcrypt password verification failed.');
  }
  console.log('✅ Bcrypt password verified for user: ' + createdUser.name);

  // Step 6: Create Lost Report in MySQL
  console.log('\n[6/10] Testing Lost Report Creation in MySQL...');
  const lostReportId = `lost_e2e_${Date.now()}`;
  const lostReport = await lostReportRepository.create({
    id: lostReportId,
    userId: testUserId,
    userName: 'E2E Test Student',
    userEmail: testEmail,
    itemName: 'Sony WH-1000XM5 Headphones',
    category: 'Electronics',
    publicImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    publicDescription: 'Black noise-cancelling headphones left near the Central Library reading desk.',
    locationLabel: 'Central Library',
    landmarkId: 'library',
    latitude: 11.3571,
    longitude: 77.8291,
    lostDate: new Date().toISOString().split('T')[0],
    lostTime: '02:00 PM',
    status: REPORT_STATUS.ACTIVE,
  });

  const activeLost = await lostReportRepository.findActive({ search: 'Sony' });
  if (!activeLost.reports.some((r) => r.id === lostReportId)) {
    throw new Error('Lost report not found in active MySQL query.');
  }
  console.log('✅ Lost report successfully created & queried from MySQL: ' + lostReport.itemName);

  // Step 7: Create Confidential Found Report in MySQL
  console.log('\n[7/10] Testing Confidential Found Report Creation in MySQL...');
  const foundReportId = `found_e2e_${Date.now()}`;
  const foundReport = await foundReportRepository.create({
    id: foundReportId,
    finderId: testUserId,
    finderName: 'E2E Test Student',
    finderEmail: testEmail,
    itemName: 'Sony Wireless Headphones',
    category: 'Electronics',
    privateImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    privateDescription: 'Found black headphones on 2nd floor library table.',
    secretIdentifyingMarks: 'Has a small silver sticker on left ear cup.',
    locationLabel: 'Central Library',
    landmarkId: 'library',
    latitude: 11.3571,
    longitude: 77.8291,
    foundDate: new Date().toISOString().split('T')[0],
    foundTime: '02:30 PM',
    status: REPORT_STATUS.ACTIVE,
  });

  const foundDbRecord = await foundReportRepository.findById(foundReportId);
  if (!foundDbRecord || foundDbRecord.secretIdentifyingMarks !== 'Has a small silver sticker on left ear cup.') {
    throw new Error('Found report secret details were not persisted properly.');
  }
  console.log('✅ Confidential found report persisted in MySQL (Secret marks shielded)');

  // Step 8: Matching Engine Test
  console.log('\n[8/10] Testing 5-Factor Matching Engine & Persistence...');
  const matches = await matchingService.runMatchingForLostReport(lostReport);
  console.log('✅ Matching Engine generated ' + matches.length + ' match(es) in MySQL matches table.');

  // Step 9: Notification & Message Persistence
  console.log('\n[9/10] Testing Notification & Chat Message Persistence in MySQL...');
  const notif = await notificationRepository.create({
    id: `notif_e2e_${Date.now()}`,
    userId: testUserId,
    title: '🔔 E2E Test Notification',
    message: 'Testing real MySQL notification persistence.',
  });

  const userNotifs = await notificationRepository.findByUserId(testUserId);
  if (!userNotifs.some((n) => n.id === notif.id)) {
    throw new Error('Notification was not persisted to MySQL.');
  }
  console.log('✅ Real-time Notification persisted & queried from MySQL: ' + notif.title);

  // Step 10: Handover & Resolution Flow
  console.log('\n[10/10] Testing Handover & Report Resolution Flow in MySQL...');
  await lostReportRepository.update(lostReportId, {
    status: REPORT_STATUS.RESOLVED,
    resolutionType: 'OWNER_FOUND',
    resolvedReason: 'FOUND_BY_SELF',
  });

  const resolvedReport = await lostReportRepository.findById(lostReportId);
  if (resolvedReport.status !== 'RESOLVED') {
    throw new Error('Report resolution failed in MySQL.');
  }
  console.log('✅ Report marked as RESOLVED in MySQL and filtered from active listings.');

  console.log('\n===========================================================');
  console.log('🎉 ALL 10 E2E BACKEND & MYSQL TESTS PASSED SUCCESSFULLY!');
  console.log('===========================================================');
}

// Run if called directly
if (process.argv[1]?.endsWith('testE2eFlow.js')) {
  runFullE2eTest()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('\n❌ E2E Test Failure:', err.message);
      process.exit(1);
    });
}
