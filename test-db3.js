const { Pool } = require('pg');

// Try connecting with postgres user (default superuser)
const pool = new Pool({
  connectionString: 'postgresql://postgres@localhost:5432/'
});

pool.query('SELECT current_database() as db').then(r => {
  console.log('Postgres connected, DBs:', r.rows);
  pool.end();
}).catch(e => {
  console.error('Postgres error:', e.message);
  pool.end();
});