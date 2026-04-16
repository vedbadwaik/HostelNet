import bcrypt from 'bcrypt';
const password = 'new_password123';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, function(err, hash) {
  console.log(hash);
  // save this hash in the database password field for the warden user
});
