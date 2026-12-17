const { Pool } = require('pg');

// Try connecting without specifying database first (connects to default)
const pool = new Pool({
  connectionString: 'postgresql://aaagf_app:Aaagf%23Db2026!Secure@localhost:5432/'
});

pool.query('SELECT current_database() as db').then(r => {
  console.log('Connected DB:', r.rows);
  pool.end();
}).catch(e => {
  console.error('Error:', e.message);
  pool.end();
});