// hashPassword.js
import bcrypt from 'bcrypt';

// Replace 'yournewpassword' with the password you want to use!
const plainPassword = 'yournewpassword';
const saltRounds = 10;

bcrypt.hash(plainPassword, saltRounds)
  .then(hash => {
    console.log('Hash for', plainPassword, ':', hash);
  })
  .catch(err => {
    console.error('Error hashing password:', err);
  });
