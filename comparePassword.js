// comparePassword.js
import bcrypt from 'bcrypt';

const password = '123'; // user input
const hash = '$2b$10$17bcjTeUO0aDzVCTC0Aa2eSo4VR1/5x7bDb/xyHnzyJpv/ybMs7PO'; // paste from DB

bcrypt.compare(password, hash)
  .then(result => {
    console.log('Password match?', result);
  })
  .catch(err => {
    console.error('Compare error:', err);
  });
