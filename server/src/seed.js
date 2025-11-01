require('dotenv').config();
const bcrypt = require('bcrypt');
const { db, init } = require('./db');

init();

const email = 'seed@local.test';
const username = 'seed';
const plain = 'Seed@1234';

db.get('SELECT * FROM users WHERE email = ?', [email], async (err, row) => {
  if (err) { console.error(err); process.exit(1); }
  if (row) {
    console.log('Seed user already exists');
    process.exit(0);
  }
  const hash = await bcrypt.hash(plain, 10);
  db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hash], function(err) {
    if (err) { console.error(err); process.exit(1); }
    console.log('Seed user created: %s / %s', email, plain);
    process.exit(0);
  });
});
