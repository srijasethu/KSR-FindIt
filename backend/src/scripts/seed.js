import { getDbPool, initializeDatabaseSchema, testDatabaseConnection } from '../config/database.js';
import { hashPassword } from '../utils/password.js';
import { USER_ROLES, REPORT_STATUS, MATCH_STATUS, VERIFICATION_STATUS } from '../models/constants.js';

async function seedMySqlDatabase() {
  console.log('🌱 Starting KSR-FindIt MySQL database seed...');

  const isConnected = await testDatabaseConnection();
  if (!isConnected) {
    throw new Error('Cannot seed database: MySQL connection test failed.');
  }

  await initializeDatabaseSchema();
  const db = getDbPool();

  const passwordHash = await hashPassword('password123');
  const adminPasswordHash = await hashPassword('admin123');

  // 1. Seed Users (with @ksrce.ac.in official college domain)
  const users = [
    {
      id: 'user_vignesh',
      name: 'Vignesh',
      email: 'vignesh.student@ksrce.ac.in',
      password: passwordHash,
      studentId: '22CSE042',
      department: 'Computer Science & Engineering',
      role: USER_ROLES.USER,
      roleTitle: 'Lost Item Reporter',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      trustScore: '⭐ Verified Student',
      itemsReturned: 3,
    },
    {
      id: 'user_srija',
      name: 'Srija Sethu',
      email: 'srijasethu@ksrce.ac.in',
      password: passwordHash,
      studentId: '22IT088',
      department: 'Information Technology',
      role: USER_ROLES.USER,
      roleTitle: 'Good Samaritan Finder',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      trustScore: '⭐ Trusted Finder',
      itemsReturned: 5,
    },
    {
      id: 'user_arun',
      name: 'Arun Kumar',
      email: 'arun.student@ksrce.ac.in',
      password: passwordHash,
      studentId: '22ECE019',
      department: 'Electronics & Communication',
      role: USER_ROLES.USER,
      roleTitle: 'Secondary Claimant',
      avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
      trustScore: '⭐ Campus Member',
      itemsReturned: 1,
    },
    {
      id: 'user_admin',
      name: 'Campus Security Desk',
      email: 'admin.security@ksrce.ac.in',
      password: adminPasswordHash,
      studentId: 'KSR-ADMIN-SEC-01',
      department: 'Campus Security & Administration',
      role: USER_ROLES.ADMIN,
      roleTitle: 'Campus Authority',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      trustScore: '🛡️ Campus Authority',
      itemsReturned: 140,
    },
  ];

  for (const u of users) {
    await db.query(
      `INSERT INTO users (id, name, email, password_hash, student_id, department, role, role_title, avatar_url, trust_score, items_returned, email_verified, account_status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'ACTIVE', NOW(), NOW())
       ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash), role = VALUES(role), updated_at = NOW();`,
      [u.id, u.name, u.email, u.password, u.studentId, u.department, u.role, u.roleTitle, u.avatarUrl, u.trustScore, u.itemsReturned]
    );
  }

  // 2. Seed Lost Reports
  const lostReports = [
    {
      id: 'lost-101',
      userId: 'user_vignesh',
      userName: 'Vignesh',
      userEmail: 'vignesh.student@ksrce.ac.in',
      itemName: 'Apple AirPods Pro (2nd Gen)',
      category: 'Electronics',
      publicImageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80',
      publicDescription: 'White wireless AirPods Pro in MagSafe charging case. Case has a small scratch near the top right hinge.',
      locationLabel: 'College Canteen',
      landmarkId: 'canteen',
      latitude: 11.3562,
      longitude: 77.8284,
      lostDate: new Date().toISOString().split('T')[0],
      lostTime: '10:30 AM',
      timeRange: '10:00 AM – 11:00 AM',
      status: REPORT_STATUS.ACTIVE,
    },
    {
      id: 'lost-102',
      userId: 'user_arun',
      userName: 'Arun Kumar',
      userEmail: 'arun.student@ksrce.ac.in',
      itemName: 'Casio FX-991CW Scientific Calculator',
      category: 'Books & Stationery',
      publicImageUrl: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80',
      publicDescription: 'Black Casio scientific calculator with sliding hard cover. Left in reference section 2nd floor.',
      locationLabel: 'Central Library',
      landmarkId: 'library',
      latitude: 11.3571,
      longitude: 77.8291,
      lostDate: new Date().toISOString().split('T')[0],
      lostTime: '02:15 PM',
      timeRange: '02:00 PM – 03:00 PM',
      status: REPORT_STATUS.ACTIVE,
    },
    {
      id: 'lost-103',
      userId: 'user_vignesh',
      userName: 'Vignesh',
      userEmail: 'vignesh.student@ksrce.ac.in',
      itemName: 'Wildcraft Black Laptop Backpack',
      category: 'Bags & Backpacks',
      publicImageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
      publicDescription: 'Black 35L waterproof backpack with red zipper cords containing semester engineering notebooks.',
      locationLabel: 'Mechanical Engineering Block',
      landmarkId: 'dept_mech',
      latitude: 11.3565,
      longitude: 77.8302,
      lostDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
      lostTime: '04:45 PM',
      timeRange: '04:30 PM – 05:30 PM',
      status: REPORT_STATUS.ACTIVE,
    },
  ];

  for (const l of lostReports) {
    await db.query(
      `INSERT INTO lost_reports (id, user_id, user_name, user_email, item_name, category, public_image_url, public_description, location_label, landmark_id, latitude, longitude, lost_date, lost_time, time_range, status, is_public, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW())
       ON DUPLICATE KEY UPDATE item_name = VALUES(item_name), status = VALUES(status), updated_at = NOW();`,
      [l.id, l.userId, l.userName, l.userEmail, l.itemName, l.category, l.publicImageUrl, l.publicDescription, l.locationLabel, l.landmarkId, l.latitude, l.longitude, l.lostDate, l.lostTime, l.timeRange, l.status]
    );
  }

  // 3. Seed Confidential Found Reports
  const foundReports = [
    {
      id: 'found-201',
      finderId: 'user_srija',
      finderName: 'Srija Sethu',
      finderEmail: 'srijasethu@ksrce.ac.in',
      itemName: 'Apple AirPods Pro in Charging Case',
      category: 'Electronics',
      privateImageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80',
      privateDescription: 'White AirPods Pro found under table #4 in the outdoor seating section.',
      secretIdentifyingMarks: 'Blue anime character sticker on the backside of the case and Bluetooth name "Vignesh\'s AirPods Pro"',
      locationLabel: 'College Canteen',
      landmarkId: 'canteen',
      latitude: 11.3562,
      longitude: 77.8284,
      foundDate: new Date().toISOString().split('T')[0],
      foundTime: '11:00 AM',
      status: REPORT_STATUS.ACTIVE,
      linkedLostReportId: 'lost-101',
    },
  ];

  for (const f of foundReports) {
    await db.query(
      `INSERT INTO found_reports (id, finder_id, finder_name, finder_email, item_name, category, private_image_url, private_description, secret_identifying_marks, location_label, landmark_id, latitude, longitude, found_date, found_time, status, is_public, linked_lost_report_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, NOW(), NOW())
       ON DUPLICATE KEY UPDATE item_name = VALUES(item_name), status = VALUES(status), updated_at = NOW();`,
      [f.id, f.finderId, f.finderName, f.finderEmail, f.itemName, f.category, f.privateImageUrl, f.privateDescription, f.secretIdentifyingMarks, f.locationLabel, f.landmarkId, f.latitude, f.longitude, f.foundDate, f.foundTime, f.status, f.linkedLostReportId]
    );
  }

  // 4. Seed Matches
  await db.query(
    `INSERT INTO matches (id, lost_report_id, found_report_id, image_score, location_score, time_score, category_score, description_score, overall_score, match_strength, status, distance_meters, location_summary, time_difference_text, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
     ON DUPLICATE KEY UPDATE overall_score = VALUES(overall_score), status = VALUES(status), updated_at = NOW();`,
    ['match_airpods_01', 'lost-101', 'found-201', 95, 100, 98, 100, 65, 93, 'STRONG_MATCH', MATCH_STATUS.SELECTED, 25, 'Very close match (within ~25m at College Canteen)', 'Lost around 10:30 AM • Found around 11:00 AM']
  );

  // 5. Seed Conversation & Messages
  await db.query(
    `INSERT INTO conversations (id, match_id, lost_report_id, found_report_id, lost_item_name, finder_id, finder_name, claimant_id, claimant_name, status, verification_rating, handover_location_id, handover_location_name, handover_finder_confirmed, handover_owner_confirmed, handover_scheduled_time, created_at, updated_at, last_message_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 'Today at 01:30 PM', NOW(), NOW(), NOW())
     ON DUPLICATE KEY UPDATE status = VALUES(status), verification_rating = VALUES(verification_rating), updated_at = NOW();`,
    ['conv-airpods-01', 'match_airpods_01', 'lost-101', 'found-201', 'Apple AirPods Pro (2nd Gen)', 'user_srija', 'Srija Sethu', 'user_vignesh', 'Vignesh', 'IN_PROGRESS', VERIFICATION_STATUS.STRONG, 'sec_office', 'College Security Office (Main Gate)']
  );

  await db.query(
    `INSERT INTO messages (id, conversation_id, sender_id, sender_name, text, is_verification_prompt, created_at)
     VALUES (?, ?, ?, ?, ?, ?, NOW())
     ON DUPLICATE KEY UPDATE text = VALUES(text);`,
    ['msg-1', 'conv-airpods-01', 'user_vignesh', 'Vignesh', 'Hi Srija, I got a notification that you may have found my AirPods Pro near the Canteen this morning. Thank you so much for reporting it!', false]
  );

  await db.query(
    `INSERT INTO messages (id, conversation_id, sender_id, sender_name, text, is_verification_prompt, created_at)
     VALUES (?, ?, ?, ?, ?, ?, NOW())
     ON DUPLICATE KEY UPDATE text = VALUES(text);`,
    ['msg-2', 'conv-airpods-01', 'user_srija', 'Srija Sethu', 'Hey Vignesh! I did find a pair near table #4. To make sure they are really yours, could you describe any unique markings, stickers, or what name appears when connecting?', true]
  );

  // 6. Seed Notifications
  await db.query(
    `INSERT INTO notifications (id, user_id, title, message, link, type, related_report_id, related_match_id, read_status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, NOW())
     ON DUPLICATE KEY UPDATE title = VALUES(title);`,
    ['notif-1', 'user_vignesh', '🔔 Possible Match Found', 'Someone may have found your Apple AirPods Pro near College Canteen around 11:00 AM.', '/messages?conv=conv-airpods-01', 'MATCH_ALERT', 'lost-101', 'match_airpods_01']
  );

  console.log('✅ MySQL Database successfully seeded with KSR-FindIt demo dataset!');
  process.exit(0);
}

seedMySqlDatabase().catch((err) => {
  console.error('❌ Seed Error:', err.message);
  process.exit(1);
});
