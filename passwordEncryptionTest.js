import bcrypt from 'bcryptjs';

const newPassword = "yourNewPasswordHere";

bcrypt.hash(newPassword, 10, (err, hash) => {
  if (err) throw err;
  console.log("New password hash:", hash);
});
