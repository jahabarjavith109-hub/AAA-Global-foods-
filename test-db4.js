const { Pool } = require('pg');

// Connect as postgres superuser (no password)
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: '',  // typically empty for local postgres install
  database: 'postgres'  // connect to default postgres DB first
});

pool.query('SELECT datname FROM pg_database WHERE datname NOT LIKE \\'template%\\' AND datname NOT LIKE \\'postgres%\\'').then(r => {
  console.log('Existing databases:', r.rows);
  pool.end();
}).catch(e => {
  console.error('Error:', e.message);
  pool.end();
});