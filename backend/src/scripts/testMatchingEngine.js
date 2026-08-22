import { matchingService } from '../services/matchingService.js';
import { scoreMatch } from '../services/matching/scoreMatch.js';
import { isItemIdentityCompatible } from '../services/matching/identityMatcher.js';
import {
  lostReportRepository,
  foundReportRepository,
  matchRepository,
  userRepository,
} from '../repositories/index.js';
import { testDatabaseConnection } from '../config/database.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    failed++;
  }
}

async function runAllMatchingTests() {
  console.log('====================================================');
  console.log('🧪 KSR-FINDIT COMPLETE MATCHING ENGINE TEST SUITE');
  console.log('====================================================\n');

  // ----------------------------------------------------------------
  // SECTION 1: 16 CORE ITEM IDENTITY & TAXONOMY TESTS
  // ----------------------------------------------------------------
  console.log('--- SECTION 1: 16 Core Item Identity Test Cases ---');

  // TEST 1: Ring vs Gold Ring -> MATCH
  {
    const res = scoreMatch(
      { id: 'lost_1', itemName: 'Gold Ring', category: 'Accessories & Jewelry' },
      { id: 'found_1', itemName: 'Ring', category: 'Accessories & Jewelry' }
    );
    assert(res.compatible === true && res.overallScore >= 60, 'Test 1: Ring vs Gold Ring -> MATCH');
  }

  // TEST 2: Ring vs Watch -> NO MATCH (CRITICAL BUG REPRODUCTION)
  {
    const res = scoreMatch(
      { id: 'lost_2', itemName: 'Watch', category: 'Accessories & Jewelry' },
      { id: 'found_2', itemName: 'Ring', category: 'Accessories & Jewelry' }
    );
    assert(
      res.compatible === false && res.overallScore === 0 && res.rejectionReason === 'ITEM_IDENTITY_MISMATCH',
      'Test 2: Ring vs Watch -> STRICTLY REJECTED (Score = 0)'
    );
  }

  // TEST 3: Gold Ring vs Ring -> MATCH
  {
    const res = scoreMatch(
      { id: 'lost_3', itemName: 'Ring', category: 'Accessories & Jewelry' },
      { id: 'found_3', itemName: 'Gold Ring', category: 'Accessories & Jewelry' }
    );
    assert(res.compatible === true && res.overallScore >= 60, 'Test 3: Gold Ring vs Ring -> MATCH');
  }

  // TEST 4: AirPods Pro vs AirPods -> MATCH
  {
    const res = scoreMatch(
      { id: 'lost_4', itemName: 'AirPods', category: 'Electronics' },
      { id: 'found_4', itemName: 'AirPods Pro', category: 'Electronics' }
    );
    assert(res.compatible === true && res.overallScore >= 70, 'Test 4: AirPods Pro vs AirPods -> MATCH');
  }

  // TEST 5: AirPods vs Watch -> NO MATCH
  {
    const res = scoreMatch(
      { id: 'lost_5', itemName: 'Watch', category: 'Electronics' },
      { id: 'found_5', itemName: 'AirPods', category: 'Electronics' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Test 5: AirPods vs Watch -> REJECTED (Score = 0)'
    );
  }

  // TEST 6: Apple Watch Series 9 vs Apple Watch -> MATCH
  {
    const res = scoreMatch(
      { id: 'lost_6', itemName: 'Apple Watch', category: 'Electronics' },
      { id: 'found_6', itemName: 'Apple Watch Series 9', category: 'Electronics' }
    );
    assert(res.compatible === true && res.overallScore >= 65, 'Test 6: Apple Watch Series 9 vs Apple Watch -> MATCH');
  }

  // TEST 7: Apple Watch vs Samsung Galaxy Watch -> REJECTED (Brand conflict)
  {
    const res = scoreMatch(
      { id: 'lost_7', itemName: 'Samsung Galaxy Watch', category: 'Electronics' },
      { id: 'found_7', itemName: 'Apple Watch', category: 'Electronics' }
    );
    assert(
      res.compatible === false && res.overallScore === 0 && res.rejectionReason === 'BRAND_MISMATCH',
      'Test 7: Apple Watch vs Samsung Galaxy Watch -> REJECTED (Brand mismatch)'
    );
  }

  // TEST 8: iPhone 15 vs iPhone 15 -> STRONG MATCH
  {
    const res = scoreMatch(
      { id: 'lost_8', itemName: 'iPhone 15', category: 'Electronics', latitude: 11.3562, longitude: 77.8284 },
      { id: 'found_8', itemName: 'iPhone 15', category: 'Electronics', latitude: 11.3562, longitude: 77.8284 }
    );
    assert(res.compatible === true && res.overallScore >= 80, 'Test 8: iPhone 15 vs iPhone 15 -> STRONG MATCH (>=80%)');
  }

  // TEST 9: iPhone 15 Pro vs iPhone 15 -> COMPATIBLE
  {
    const res = scoreMatch(
      { id: 'lost_9', itemName: 'iPhone 15', category: 'Electronics' },
      { id: 'found_9', itemName: 'iPhone 15 Pro', category: 'Electronics' }
    );
    assert(res.compatible === true, 'Test 9: iPhone 15 Pro vs iPhone 15 -> COMPATIBLE');
  }

  // TEST 10: Samsung Galaxy S24 vs iPhone 15 -> NO MATCH
  {
    const res = scoreMatch(
      { id: 'lost_10', itemName: 'iPhone 15', category: 'Electronics' },
      { id: 'found_10', itemName: 'Samsung Galaxy S24', category: 'Electronics' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Test 10: Samsung Galaxy S24 vs iPhone 15 -> REJECTED (Brand/Model mismatch)'
    );
  }

  // TEST 11: Black Backpack vs Backpack -> MATCH
  {
    const res = scoreMatch(
      { id: 'lost_11', itemName: 'Backpack', category: 'Bags & Backpacks' },
      { id: 'found_11', itemName: 'Black Backpack', category: 'Bags & Backpacks' }
    );
    assert(res.compatible === true && res.overallScore >= 65, 'Test 11: Black Backpack vs Backpack -> MATCH');
  }

  // TEST 12: Backpack vs Water Bottle -> NO MATCH
  {
    const res = scoreMatch(
      { id: 'lost_12', itemName: 'Water Bottle', category: 'Water Bottles & Flasks' },
      { id: 'found_12', itemName: 'Backpack', category: 'Bags & Backpacks' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Test 12: Backpack vs Water Bottle -> REJECTED (Score = 0)'
    );
  }

  // TEST 13: Wallet vs Black Leather Wallet -> MATCH
  {
    const res = scoreMatch(
      { id: 'lost_13', itemName: 'Black Leather Wallet', category: 'Wallets & Purses' },
      { id: 'found_13', itemName: 'Wallet', category: 'Wallets & Purses' }
    );
    assert(res.compatible === true && res.overallScore >= 70, 'Test 13: Wallet vs Black Leather Wallet -> MATCH');
  }

  // TEST 14: Ring vs Bracelet -> NO MATCH
  {
    const res = scoreMatch(
      { id: 'lost_14', itemName: 'Bracelet', category: 'Accessories & Jewelry' },
      { id: 'found_14', itemName: 'Ring', category: 'Accessories & Jewelry' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Test 14: Ring vs Bracelet -> REJECTED (Score = 0)'
    );
  }

  // TEST 15: Laptop vs MacBook -> COMPATIBLE
  {
    const res = scoreMatch(
      { id: 'lost_15', itemName: 'MacBook Air', category: 'Electronics' },
      { id: 'found_15', itemName: 'Laptop', category: 'Electronics' }
    );
    assert(res.compatible === true, 'Test 15: Laptop vs MacBook -> COMPATIBLE');
  }

  // TEST 16: MacBook vs Windows Laptop -> COMPATIBLE AT TYPE LEVEL
  {
    const res = isItemIdentityCompatible(
      { itemName: 'MacBook' },
      { itemName: 'Windows Laptop' }
    );
    assert(res.compatible === true, 'Test 16: MacBook vs Windows Laptop -> Compatible at laptop type level');
  }

  // ----------------------------------------------------------------
  // SECTION 2: OVERRIDE GATE TESTS (LOCATION / TIME / IMAGE / DESC)
  // ----------------------------------------------------------------
  console.log('\n--- SECTION 2: Override Gate Tests (No Signal Can Override Mismatch) ---');

  // Location Override Test (Same location: 0 meters distance)
  {
    const res = scoreMatch(
      { id: 'lost_l', itemName: 'Watch', category: 'Accessories', latitude: 11.3562, longitude: 77.8284, locationLabel: 'College Canteen' },
      { id: 'found_l', itemName: 'Ring', category: 'Accessories', latitude: 11.3562, longitude: 77.8284, locationLabel: 'College Canteen' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Location Override: Ring vs Watch at 0m distance is STILL REJECTED (Score = 0)'
    );
  }

  // Time Override Test (Same date & time: 11:00 AM)
  {
    const res = scoreMatch(
      { id: 'lost_t', itemName: 'Watch', category: 'Accessories', lostDate: '2026-08-22', lostTime: '11:00 AM' },
      { id: 'found_t', itemName: 'Ring', category: 'Accessories', foundDate: '2026-08-22', foundTime: '11:00 AM' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Time Override: Ring vs Watch at exact same minute is STILL REJECTED (Score = 0)'
    );
  }

  // Image & Category Override Test (Same category: Accessories)
  {
    const res = scoreMatch(
      { id: 'lost_i', itemName: 'Watch', category: 'Accessories', publicImage: '/watch.jpg' },
      { id: 'found_i', itemName: 'Ring', category: 'Accessories', privateImage: '/ring.jpg' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Image/Category Override: Ring vs Watch in same category is STILL REJECTED (Score = 0)'
    );
  }

  // Description Override Test ("near the watch shop" in description)
  {
    const res = scoreMatch(
      { id: 'lost_d', itemName: 'Watch', category: 'Accessories', publicDescription: 'Lost near the watch shop near canteen' },
      { id: 'found_d', itemName: 'Ring', category: 'Accessories', privateDescription: 'Found near the watch shop near canteen' }
    );
    assert(
      res.compatible === false && res.overallScore === 0,
      'Description Override: Incidental word "watch" in Ring description does NOT cause match (Score = 0)'
    );
  }

  // ----------------------------------------------------------------
  // SECTION 3: REAL MYSQL PERSISTENCE & MATCH PIPELINE TEST
  // ----------------------------------------------------------------
  console.log('\n--- SECTION 3: MySQL Integration & Matching Pipeline ---');

  try {
    const isDbConnected = await testDatabaseConnection();
    assert(isDbConnected === true, 'MySQL database connected');

    // Create a real test user
    const testUser = await userRepository.create({
      id: `usr_match_test_${Date.now()}`,
      name: 'Match Test Student',
      email: `matchtest_${Date.now()}@ksrce.ac.in`,
      passwordHash: '$2b$10$dummyHashValueForTestingOnly1234567890',
      collegeIdNumber: `21CS${Date.now().toString().slice(-4)}`,
      department: 'CSE',
      yearOfStudy: '4th Year',
      phone: '9876543210',
      role: 'USER',
    });

    // Create a real Found Report for "Ring"
    const foundRing = await foundReportRepository.create({
      id: `found_test_${Date.now()}`,
      finderId: testUser.id,
      finderName: testUser.name,
      finderEmail: testUser.email,
      itemName: 'Ring',
      category: 'Accessories & Jewelry',
      locationLabel: 'College Canteen',
      latitude: 11.3562,
      longitude: 77.8284,
      foundDate: '2026-08-22',
      foundTime: '10:30 AM',
      privateDescription: 'Found near the canteen corner table',
      privateImage: 'https://example.com/ring.jpg',
      status: 'ACTIVE',
    });

    // Create a real Lost Report for "Watch"
    const lostWatch = await lostReportRepository.create({
      id: `lost_test_watch_${Date.now()}`,
      userId: testUser.id,
      userName: testUser.name,
      userEmail: testUser.email,
      itemName: 'Watch',
      category: 'Accessories & Jewelry',
      locationLabel: 'College Canteen',
      latitude: 11.3562,
      longitude: 77.8284,
      lostDate: '2026-08-22',
      lostTime: '10:30 AM',
      publicDescription: 'Lost my digital wrist watch',
      publicImage: 'https://example.com/watch.jpg',
      status: 'ACTIVE',
    });

    // Run matching for Found Ring against Lost Watch
    const matchesForRing = await matchingService.runMatchingForFoundReport(foundRing);

    // Verify: Watch MUST NOT appear in matches
    const watchMatchFound = matchesForRing.some((m) => m.lostReportId === lostWatch.id);
    assert(
      watchMatchFound === false,
      'MySQL Pipeline: Watch is NOT matched with Found Ring (0 false matches in database)'
    );

    // Now create a real Lost Report for "Gold Ring"
    const lostGoldRing = await lostReportRepository.create({
      id: `lost_test_ring_${Date.now()}`,
      userId: testUser.id,
      userName: testUser.name,
      userEmail: testUser.email,
      itemName: 'Gold Ring',
      category: 'Accessories & Jewelry',
      locationLabel: 'College Canteen',
      latitude: 11.3562,
      longitude: 77.8284,
      lostDate: '2026-08-22',
      lostTime: '10:30 AM',
      publicDescription: 'Lost my gold wedding ring',
      publicImage: 'https://example.com/goldring.jpg',
      status: 'ACTIVE',
    });

    // Run matching again for Found Ring
    const matchesAfterGoldRing = await matchingService.runMatchingForFoundReport(foundRing);

    // Verify: Gold Ring MUST be matched with Found Ring
    const goldRingMatch = matchesAfterGoldRing.find((m) => m.lostReportId === lostGoldRing.id);
    assert(
      goldRingMatch !== undefined && goldRingMatch.overallScore >= 70,
      `MySQL Pipeline: Gold Ring is SUCCESSFULLY matched with Found Ring (Score: ${goldRingMatch?.overallScore}%)`
    );

    // Cleanup test records
    const dbPool = (await import('../config/database.js')).getDbPool();
    await dbPool.query('DELETE FROM matches WHERE lost_report_id IN (?, ?) OR found_report_id = ?;', [lostWatch.id, lostGoldRing.id, foundRing.id]);
    await dbPool.query('DELETE FROM lost_reports WHERE id IN (?, ?);', [lostWatch.id, lostGoldRing.id]);
    await dbPool.query('DELETE FROM found_reports WHERE id = ?;', [foundRing.id]);
    await dbPool.query('DELETE FROM users WHERE id = ?;', [testUser.id]);
  } catch (err) {
    console.error('MySQL Test Error:', err);
    assert(false, `MySQL Test failed with error: ${err.message}`);
  }

  // ----------------------------------------------------------------
  // SUMMARY
  // ----------------------------------------------------------------
  console.log('\n====================================================');
  console.log(`📊 TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runAllMatchingTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
