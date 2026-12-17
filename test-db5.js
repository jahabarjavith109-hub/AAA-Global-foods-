const { Pool } = require('pg');

// Try connecting as postgres superuser to list databases
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: '',
  database: 'postgres'
});

pool.query('SELECT datname FROM pg_database').then(r => {
  console.log('All databases:', r.rows.map(r => r.datname));
  pool.end();
}).catch(e => {
  console.error('Error:', e.message);
  // Try to create the database
  pool.query('CREATE DATABASE aaagf_websites').then(() => {
    console.log('Database created successfully');
  }).catch(e2 => {
    console.error('Create DB error:', e2.message);
  }).finally(() => pool.end());
});