import bcrypt from 'bcrypt';

const password = 'yahraj@2005';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, function(err, hash) {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Hashed password:', hash);
});
