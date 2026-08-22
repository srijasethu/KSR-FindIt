import mysql from 'mysql2/promise';

const passwords = [
  'vignesh2004',
  'vignesh2005',
  'vignesh2006',
  'vignesh2003',
  'vignesh2002',
  'vignesh2001',
  'vignesh2000',
  '123456789',
  '1234567890',
  '0000',
  '00000000',
  'mysql80',
  'MySQL80',
  'mysql@123',
  'MySQL@123',
  'ksrce@123',
  'Ksrce@123',
  'KSRCE@123',
  'ksrfindit123',
  'Ksrfindit@123',
  'LAF@123',
  'laf123',
  'Ksr@2024',
  'Ksr@2025',
  'Ksr@2026',
  'root2024',
  'root2025',
  'root2026'
];

async function check() {
  for (const pwd of passwords) {
    try {
      const conn = await mysql.createConnection({
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: pwd,
      });
      console.log(`🎉 SUCCESS: Connected with password: ${pwd}`);
      await conn.end();
      return pwd;
    } catch (e) {
      // ignore
    }
  }
  console.log('Finished testing.');
}

check();
