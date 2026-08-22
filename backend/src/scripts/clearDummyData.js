import { getDbPool, initializeDatabaseSchema, testDatabaseConnection } from '../config/database.js';

async function clearDummyData() {
  console.log('🧹 Clearing dummy test records from MySQL database...');

  const isConnected = await testDatabaseConnection();
  if (!isConnected) {
    throw new Error('Cannot connect to MySQL database.');
  }

  await initializeDatabaseSchema();
  const db = getDbPool();

  // Clear dummy reports, matches, messages, conversations, notifications
  await db.query('DELETE FROM messages;');
  await db.query('DELETE FROM conversations;');
  await db.query('DELETE FROM matches;');
  await db.query('DELETE FROM handovers;');
  await db.query('DELETE FROM verifications;');
  await db.query('DELETE FROM notifications;');
  await db.query('DELETE FROM found_reports;');
  await db.query('DELETE FROM lost_reports;');
  
  // Also remove transient e2e test users if any
  await db.query("DELETE FROM users WHERE email LIKE 'e2e.test%' OR id LIKE 'test_user%';");

  console.log('✅ All dummy lost reports, found reports, matches, and chats successfully cleared from MySQL database!');
  console.log('✨ The database is now 100% clean and ready for real user-submitted reports and images.');
  process.exit(0);
}

clearDummyData().catch((err) => {
  console.error('❌ Error clearing dummy data:', err.message);
  process.exit(1);
});
