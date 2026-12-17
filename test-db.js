const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgresql://aaagf_app:Aaagf%23Db2026!Secure@localhost:5432/aaagf_websites'
});

pool.query('SELECT current_database() as db, version() as ver').then(r => {
  console.log('Database result:', r.rows);
  pool.end();
  process.exit(0);
}).catch(e => {
  console.error('Connection error:', e.message);
  pool.end();
  process.exit(1);
});